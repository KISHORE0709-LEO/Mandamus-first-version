import os
import uuid
import tempfile
import time
import logging
import json
from datetime import datetime, timezone

import fitz  # PyMuPDF
import boto3

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
import asyncio
from botocore.exceptions import ClientError
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv(override=True)

app = FastAPI()

# Enable CORS for localhost:5173
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {"status": "running", "service": "mandamus-summariser"}

def get_s3_client():
    return boto3.client(
        "s3",
        aws_access_key_id=os.getenv("AWS_ACCESS_KEY_ID"),
        aws_secret_access_key=os.getenv("AWS_SECRET_ACCESS_KEY"),
        region_name=os.getenv("AWS_REGION")
    )

def get_textract_client():
    return boto3.client(
        "textract",
        aws_access_key_id=os.getenv("AWS_ACCESS_KEY_ID"),
        aws_secret_access_key=os.getenv("AWS_SECRET_ACCESS_KEY"),
        region_name=os.getenv("AWS_REGION")
    )

def get_bedrock_client():
    return boto3.client(
        "bedrock-runtime",
        aws_access_key_id=os.getenv("AWS_ACCESS_KEY_ID"),
        aws_secret_access_key=os.getenv("AWS_SECRET_ACCESS_KEY"),
        region_name=os.getenv("AWS_REGION")
    )

def summarise_with_bedrock(extracted_text: str) -> dict:
    bedrock = get_bedrock_client()
    
    system_prompt = (
        "You are a legal document analyser for Indian courts. "
        "Extract information and return ONLY a valid JSON object with no extra text, no markdown, no backticks. "
        "Fields required: case_id (string), court_name (string), petitioner (string), petitioner_counsel (string), "
        "respondent (string), respondent_counsel (string), filing_date (string), pending_duration (string), "
        "key_facts (array of 3-5 strings), ipc_sections (array of objects with section and description fields), "
        "core_legal_questions (array of strings), evidence (array of strings), case_type (string like CRIMINAL_PETITION), "
        "is_undertrial (boolean), confidence_score (number between 0-100)."
    )
    
    messages = [
        {
            "role": "user",
            "content": f"Document text:\n{extracted_text}"
        }
    ]
    
    try:
        response = bedrock.invoke_model(
            modelId="us.anthropic.claude-sonnet-4-6",
            body=json.dumps({
                "anthropic_version": "bedrock-2023-05-31",
                "max_tokens": 4096,
                "system": system_prompt,
                "messages": messages,
                "temperature": 0.0
            }),
            contentType="application/json",
            accept="application/json"
        )
        
        response_body = json.loads(response.get('body').read())
        content = response_body.get('content', [])[0].get('text', '')
        
        # Clean up any residual markdown backticks
        content = content.strip()
        if content.startswith("```json"):
            content = content[7:]
        elif content.startswith("```"):
            content = content[3:]
        if content.endswith("```"):
            content = content[:-3]
        content = content.strip()
            
        parsed_json = json.loads(content)
        return parsed_json
        
    except json.JSONDecodeError as e:
        logger.error(f"Failed to parse JSON from Bedrock response: {str(e)}")
        return {"error": "Failed to parse JSON response from the model."}
    except Exception as e:
        logger.error(f"Error calling Bedrock: {str(e)}")
        return {"error": f"Failed to connect to AWS Bedrock: {str(e)}"}

def extract_text(s3_key: str) -> str:
    s3_client = get_s3_client()
    bucket_name = "mandamus-cases"
    
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp_file:
        temp_path = tmp_file.name
    
    try:
        # Download from S3
        s3_client.download_file(bucket_name, s3_key, temp_path)
        
        # Try PyMuPDF
        extracted_text = ""
        try:
            doc = fitz.open(temp_path)
            for page in doc:
                extracted_text += page.get_text() + "\n"
            doc.close()
        except Exception as e:
            logger.warning(f"PyMuPDF extraction failed: {e}")
            
        if len(extracted_text.strip()) >= 100:
            logger.info("Extracted text using PyMuPDF")
            return extracted_text.strip(), "pymupdf"
            
        # Fall back to AWS Textract
        logger.info("Falling back to AWS Textract")
        textract_client = get_textract_client()
        
        response = textract_client.start_document_text_detection(
            DocumentLocation={
                'S3Object': {
                    'Bucket': bucket_name,
                    'Name': s3_key
                }
            }
        )
        
        job_id = response['JobId']
        
        # Poll for completion
        while True:
            job_status = textract_client.get_document_text_detection(JobId=job_id)
            status = job_status['JobStatus']
            
            if status in ['SUCCEEDED', 'FAILED']:
                break
            
            time.sleep(2)
            
        if status == 'SUCCEEDED':
            text_blocks = []
            next_token = None
            
            while True:
                if next_token:
                    job_status = textract_client.get_document_text_detection(JobId=job_id, NextToken=next_token)
                
                for block in job_status.get('Blocks', []):
                    if block['BlockType'] == 'LINE':
                        text_blocks.append(block['Text'])
                        
                next_token = job_status.get('NextToken')
                if not next_token:
                    break
                    
            extracted_text = "\n".join(text_blocks)
            logger.info("Extracted text using AWS Textract")
            return extracted_text, "textract"
        else:
            raise Exception("AWS Textract job failed")
            
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)

@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    if not file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed.")
    
    s3_client = get_s3_client()
    bucket_name = "mandamus-cases"
    
    unique_filename = f"{uuid.uuid4()}_{file.filename}"
    s3_key = f"uploads/{unique_filename}"
    
    try:
        s3_client.upload_fileobj(
            file.file,
            bucket_name,
            s3_key,
            ExtraArgs={"ContentType": file.content_type or "application/pdf"}
        )
    except ClientError as e:
        raise HTTPException(status_code=500, detail=f"S3 Upload failed: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred: {str(e)}")
        
    return {
        "status": "success",
        "s3_key": s3_key,
        "original_filename": file.filename,
        "upload_timestamp": datetime.now(timezone.utc).isoformat(),
    }

@app.post("/summarise")
async def summarise_document(file: UploadFile = File(...)):
    if not file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed.")
        
    file_bytes = await file.read()
    filename = file.filename
    content_type = file.content_type

    async def generate():
        start_time = time.time()
        try:
            yield json.dumps({"processing_status": "uploading"}) + "\n"
            
            s3_client = get_s3_client()
            bucket_name = "mandamus-cases"
            unique_filename = f"{uuid.uuid4()}_{filename}"
            s3_key = f"uploads/{unique_filename}"
            
            def upload():
                import io
                s3_client.upload_fileobj(
                    io.BytesIO(file_bytes),
                    bucket_name,
                    s3_key,
                    ExtraArgs={"ContentType": content_type or "application/pdf"}
                )
            await asyncio.to_thread(upload)
            
            yield json.dumps({"processing_status": "extracting"}) + "\n"
            extracted_text, extraction_method = await asyncio.to_thread(extract_text, s3_key)
            
            yield json.dumps({"processing_status": "summarising"}) + "\n"
            bedrock_result = await asyncio.to_thread(summarise_with_bedrock, extracted_text)
            
            if "error" in bedrock_result:
                raise Exception(f"Bedrock Error: {bedrock_result['error']}")
                
            yield json.dumps({"processing_status": "structuring"}) + "\n"
            
            processing_time = round(time.time() - start_time, 2)
            final_response = {
                "processing_status": "complete",
                **bedrock_result,
                "s3_key": s3_key,
                "extraction_method": extraction_method,
                "processing_time": processing_time
            }
            yield json.dumps(final_response) + "\n"
            
        except Exception as e:
            yield json.dumps({"processing_status": "failed", "error": str(e)}) + "\n"

    return StreamingResponse(generate(), media_type="application/x-ndjson")

if __name__ == "__main__":
    import uvicorn
    # Run the server on port 8000
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
