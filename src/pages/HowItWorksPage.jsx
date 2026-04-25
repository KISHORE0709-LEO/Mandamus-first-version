import React from "react";
import { LogIn, Layout, FileText, Search, PenTool, Calendar, Video, Rocket, ChevronDown, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";
import "./HowItWorksPage.css";

const steps = [
    {
        num: "01",
        icon: LogIn,
        title: "Secure Login",
        desc: "Access the Judicial AI Platform using your secure credentials. Multi-factor authentication ensures the highest level of security for the digital courtroom.",
        accent: "bg-red",
    },
    {
        num: "02",
        icon: Layout,
        title: "Your Dashboard",
        desc: "A streamlined workspace that organizes your caseload and provides quick access to all judicial intelligence tools in one view.",
        accent: "bg-grey",
    },
    {
        num: "03",
        icon: FileText,
        title: "Summariser",
        desc: "Save hours of reading. Our AI extracts essential facts, legal issues, and procedural history from massive case files in seconds.",
        accent: "bg-red",
    },
    {
        num: "04",
        icon: Search,
        title: "Precedent Finder",
        desc: "Search through vast legal databases to find the most relevant case law and precedents that align with your current case's specifics.",
        accent: "bg-grey",
    },
    {
        num: "05",
        icon: PenTool,
        title: "Draft Generator",
        desc: "Generate high-quality judicial drafts and orders based on analyzed facts and precedents, complete with accurate citations.",
        accent: "bg-red",
    },
    {
        num: "06",
        icon: Calendar,
        title: "Smart Scheduler",
        desc: "Automate and optimize your court calendar. Reduce delays by intelligently scheduling hearings based on urgency and availability.",
        accent: "bg-grey",
    },
    {
        num: "07",
        icon: Video,
        title: "Virtual Hearing",
        desc: "Conduct secure, remote court proceedings with integrated video, evidence sharing, and real-time transcription tools.",
        accent: "bg-red",
    },
];

const DesktopConnector = ({ fromSide }) => {
    const isLeft = fromSide === "left";

    return (
        <div className="hidden md:block w-full h-28 lg:h-36 relative z-10 pointer-events-none">
            <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="overflow-visible"
            >
                <path
                    d={isLeft
                        ? "M 25,0 L 25,15 C 25,60 75,40 75,85 L 75,100"
                        : "M 75,0 L 75,15 C 75,60 25,40 25,85 L 25,100"}
                    fill="none"
                    stroke="var(--primary-red)"
                    strokeWidth="4"
                    strokeDasharray="8 8"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="opacity-90 drop-shadow-sm"
                />
            </svg>
            <div
                className="absolute text-primary translate-x-[-50%] bottom-[-10px]"
                style={{ left: isLeft ? "75%" : "25%" }}
            >
                <ChevronDown size={32} strokeWidth={3.5} style={{ color: 'var(--primary-red)' }} />
            </div>
        </div>
    );
};

const MobileConnector = ({ fromSide }) => {
    const isLeft = fromSide === "left";

    return (
        <div className="block md:hidden w-full h-16 relative z-10 pointer-events-none">
            <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="overflow-visible"
            >
                <path
                    d={isLeft
                        ? "M 50,0 C 40,40 60,60 50,100"
                        : "M 50,0 C 60,40 40,60 50,100"}
                    fill="none"
                    stroke="var(--primary-red)"
                    strokeWidth="3.5"
                    strokeDasharray="6 8"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="opacity-90 drop-shadow-sm"
                />
            </svg>
            <div className="absolute text-primary bottom-[-12px] left-[50%] -translate-x-1/2">
                <ChevronDown size={28} strokeWidth={3.5} style={{ color: 'var(--primary-red)' }} />
            </div>
        </div>
    );
};

const StepCard = ({ step, Icon }) => (
    <article className="group step-card">
        <div className={cn(
            "card-glow-bg",
            step.accent === 'bg-red' ? 'glow-red' : 'glow-grey'
        )} />

        <div className="card-content">
            <div className="card-header">
                <div className={cn(
                    "icon-box",
                    step.accent === 'bg-red' ? 'bg-primary-red' : 'bg-surface-light'
                )}>
                    <Icon size={28} strokeWidth={2.25} />
                </div>
                <div className="step-number">
                    {step.num}
                </div>
            </div>

            <div className="card-body">
                <h3 className="step-title-text">
                    {step.title}
                </h3>
                <p className="step-desc-text">
                    {step.desc}
                </p>
            </div>
        </div>
    </article>
);


const HowItWorksPage = () => {
    const navigate = useNavigate();

    return (
        <div className="hiw-page-wrapper">
            <button className="back-btn" onClick={() => navigate('/')}>
                <ArrowLeft size={20} /> Back to Home
            </button>

            <div className="container mx-auto pt-16 pb-24 px-4">

                <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
                    <h1 className="hiw-main-headline">
                        The Road to{" "}
                        <span className="headline-highlight">
                            Faster Justice
                        </span>
                    </h1>
                    <p className="hiw-main-subtitle">
                        From secure access to digital courtroom tools — Mandamus simplifies the judicial workflow for modern judges.
                    </p>
                </div>

                <div className="roadmap-container">
                    {steps.map((step, i) => {
                        const isLeft = i % 2 === 0;
                        const isLast = i === steps.length - 1;

                        return (
                            <React.Fragment key={step.num}>
                                <div className={cn(
                                    "roadmap-step",
                                    isLeft ? "md-left" : "md-right"
                                )}>
                                    <StepCard step={step} Icon={step.icon} />
                                </div>

                                {!isLast && (
                                    <>
                                        <DesktopConnector fromSide={isLeft ? "left" : "right"} />
                                        <MobileConnector fromSide={isLeft ? "left" : "right"} />
                                    </>
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>

                <div className="hiw-footer-cta">
                    <p className="cta-text">
                        Ready to transform your courtroom?
                    </p>
                    <button
                        onClick={() => navigate('/login')}
                        className="hiw-cta-btn"
                    >
                        Get Started <Rocket size={20} className="rocket-icon" />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default HowItWorksPage;
