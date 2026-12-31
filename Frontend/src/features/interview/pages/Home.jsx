import { useEffect, useRef, useState } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview.js";
import { useAuth } from "../../auth/hooks/useAuth.js";
import {useNavigate} from 'react-router';

const MAX_JD_LENGTH = 5000;

const SNOWFLAKES = Array.from({ length: 42 }, (_, i) => ({
    id: i,
    left: `${((i * 23.7 + 7) % 100).toFixed(2)}%`,
    size: `${(2 + (i % 4) * 1.1).toFixed(1)}px`,
    opacity: (0.18 + ((i * 17) % 50) / 100).toFixed(2),
    duration: `${(9 + ((i * 7) % 11)).toFixed(1)}s`,
    delay: `-${((i * 3.1) % 18).toFixed(1)}s`,
    drift: `${((i % 2 === 0 ? 1 : -1) * (16 + (i % 5) * 9))}px`,
    blur: i % 5 === 0 ? "1px" : "0px",
}));

const Home = () => {

    const navigate = useNavigate();

    const {loading, genereteReport, reports, getReports} = useInterview();
    const { handleLogout } = useAuth();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    

    useEffect(() => {
        getReports();
    }, []);

    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");

    const [resumeFile, setResumeFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [statusMessage, setStatusMessage] = useState(null);

    const resumeInputRef = useRef();

    
    const jdInputRef = useRef(null);
    const selfDescInputRef = useRef(null);

    const handleGenerateReport = async () => {
        const file = resumeFile || resumeInputRef.current?.files?.[0];
        const data = await genereteReport({ jobDescription, selfDescription, resumeFile: file });
        if (data?._id) {
            navigate(`/interview/${data._id}`);
        }
    };


    const onLogout =async()=>{
        try {
            await handleLogout();
            navigate("/login");
        } catch (error) {
            console.log(error);
        }
    }
    
    const handleFileSelect = (file) => {
        if (!file) return;
        setResumeFile(file);
        setStatusMessage(null);
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        handleFileSelect(file);
    };

    const handleClearFile = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setResumeFile(null);
        if (resumeInputRef.current) {
            resumeInputRef.current.value = "";
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        handleFileSelect(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!jobDescription.trim()) {
            jdInputRef.current?.focus();
            return;
        }

        if (!resumeFile && !selfDescription.trim()) {
            setStatusMessage("missing-profile");
            selfDescInputRef.current?.focus();
            return;
        }

        setStatusMessage(null);
        await handleGenerateReport();
    };

    if (loading) {
        return (
            <main className="Loading-screen">
                <h1>Loading your interview plan...</h1>
            </main>
        );
    }

    return (
        <div className="home-page">
            {/* Ambient Snowfall Background */}
            <div className="snowfall" aria-hidden="true">
                {SNOWFLAKES.map((flake) => (
                    <span
                        key={flake.id}
                        className="snowfall__flake"
                        style={{
                            left: flake.left,
                            width: flake.size,
                            height: flake.size,
                            opacity: flake.opacity,
                            filter: flake.blur !== "0px" ? `blur(${flake.blur})` : undefined,
                            animationDuration: flake.duration,
                            animationDelay: flake.delay,
                            "--snow-drift": flake.drift,
                        }}
                    />
                ))}
            </div>

            {/* Top Action Bar */}
            <header className="home-topbar">
                <button
                    type="button"
                    className="home-topbar__logout-btn"
                    onClick={onLogout}
                    disabled={isLoggingOut}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
                </button>
            </header>

            <main className="home">
                {/* Hero Header */}
                <header className="home__header">
                    <h1 className="home__title">
                        Create Your Custom{" "}
                        <span className="home__title-gradient">Interview Plan</span>
                    </h1>
                    <p className="home__subtitle">
                        Let our AI analyze the job requirements and your unique profile to build a
                        winning strategy.
                    </p>
                </header>

                {/* Main Two-Column Strategy Card */}
                <section className="home__card" aria-label="Interview Plan Builder">
                    <form className="home__form" onSubmit={handleSubmit}>
                        <div className="home__grid">
                            {/* Left Column: Target Job Description */}
                            <div className="home__column home__column--left">
                                <div className="home__column-header">
                                    <div className="home__column-title-group">
                                        <svg
                                            className="home__icon home__icon--accent"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            aria-hidden="true"
                                        >
                                            <path d="M20 6h-4V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Zm-6 0h-4V4h4v2Z" />
                                        </svg>
                                        <label
                                            htmlFor="job-description"
                                            className="home__column-title"
                                        >
                                            Target Job Description
                                        </label>
                                    </div>
                                    <span className="home__badge">Required</span>
                                </div>

                                <div className="home__textarea-wrapper">
                                    <textarea
                                        ref={jdInputRef}
                                        id="job-description"
                                        name="jobDescription"
                                        className="home__textarea home__textarea--jd"
                                        maxLength={MAX_JD_LENGTH}
                                        required
                                        value={jobDescription}
                                        onChange={(e) => setJobDescription(e.target.value)}
                                        placeholder={
                                            "Paste the full job description here...\n\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'"
                                        }
                                    />
                                    <div className="home__char-count" aria-live="polite">
                                        <span>
                                            {jobDescription.length} / {MAX_JD_LENGTH} chars
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Your Profile */}
                            <div className="home__column home__column--right">
                                <div className="home__column-title-group">
                                    <svg
                                        className="home__icon home__icon--accent"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2.25c-4.14 0-7.5 2.13-7.5 4.75V20a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-1c0-2.62-3.36-4.75-7.5-4.75Z" />
                                    </svg>
                                    <h2 className="home__column-title">Your Profile</h2>
                                </div>

                                {/* Upload Resume Section */}
                                <div className="home__field">
                                    <div className="home__label-row">
                                        <span className="home__label">Upload Resume</span>
                                        <span className="home__label-hint">(Best Results)</span>
                                    </div>

                                    <label
                                        htmlFor="resume-file"
                                        className={`home__dropzone${
                                            isDragging ? " home__dropzone--dragging" : ""
                                        }`}
                                        onDragEnter={handleDragOver}
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                    >
                                        <input
                                            // ref={fileInputRef}
                                            ref={resumeInputRef}
                                            id="resume-file"
                                            name="resumeFile"
                                            type="file"
                                            accept=".pdf,.docx,.doc"
                                            className="home__sr-only"
                                            onChange={handleFileChange}
                                        />

                                        <div className="home__dropzone-icon">
                                            <svg
                                                className="home__icon home__icon--accent"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                aria-hidden="true"
                                            >
                                                <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4a7.48 7.48 0 0 0-6.64 4.04A6 6 0 0 0 6 20h13a5 5 0 0 0 .35-9.96ZM14 13v4h-4v-4H7l5-5 5 5h-3Z" />
                                            </svg>
                                        </div>

                                        {!resumeFile ? (
                                            <div className="home__dropzone-copy">
                                                <span className="home__dropzone-primary">
                                                    Click to upload or drag &amp; drop
                                                </span>
                                                <span className="home__dropzone-secondary">
                                                    PDF or DOCX (Max 3MB)
                                                </span>
                                            </div>
                                        ) : (
                                            <div className="home__file-chip">
                                                <svg
                                                    className="home__icon home__icon--accent"
                                                    viewBox="0 0 24 24"
                                                    fill="currentColor"
                                                    aria-hidden="true"
                                                >
                                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 7V3.5L18.5 9H14Zm-6 4h8v1.5H8V13Zm0 3h8v1.5H8V16Z" />
                                                </svg>
                                                <span className="home__file-name">
                                                    {resumeFile.name}
                                                </span>
                                                <button
                                                    type="button"
                                                    className="home__file-remove"
                                                    aria-label="Remove uploaded resume"
                                                    onClick={handleClearFile}
                                                >
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        aria-hidden="true"
                                                    >
                                                        <path d="M18 6 6 18M6 6l12 12" />
                                                    </svg>
                                                </button>
                                            </div>
                                        )}
                                    </label>
                                </div>

                                {/* OR Divider */}
                                <div className="home__divider" aria-hidden="true">
                                    <span className="home__divider-line" />
                                    <span className="home__divider-text">OR</span>
                                    <span className="home__divider-line" />
                                </div>

                                {/* Quick Self-Description */}
                                <div className="home__field">
                                    <label htmlFor="self-description" className="home__label">
                                        Quick Self-Description
                                    </label>
                                    <textarea
                                        ref={selfDescInputRef}
                                        id="self-description"
                                        name="selfDescription"
                                        className="home__textarea home__textarea--self"
                                        rows={4}
                                        value={selfDescription}
                                        onChange={(e) => {
                                            setSelfDescription(e.target.value);
                                            if (statusMessage) setStatusMessage(null);
                                        }}
                                        placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                                    />
                                </div>

                                {/* Info Callout */}
                                <div className="home__info" role="alert">
                                    <svg
                                        className="home__icon home__icon--info"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z" />
                                    </svg>
                                    <span className="home__info-text">
                                        {statusMessage === "missing-profile" ? (
                                            <>
                                                Please upload a <strong>Resume</strong> or add a{" "}
                                                <strong>Self Description</strong> to continue.
                                            </>
                                        ) : (
                                            <>
                                                Either a <strong>Resume</strong> or a{" "}
                                                <strong>Self Description</strong> is required to
                                                generate a personalized plan.
                                            </>
                                        )}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Card Footer Action Bar */}
                        <footer className="home__card-footer">
                            <span className="home__meta">
                                AI-Powered Strategy Generation • Approx 30s
                            </span>

                            <button type="submit" className="home__submit-btn">
                                <svg
                                    className="home__icon"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9Zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5ZM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15Z" />
                                </svg>
                                <span>Generate My Interview Strategy</span>
                            </button>
                        </footer>
                    </form>
                </section>

                {/* Recent Reports List */}
                {reports?.length > 0 && (
                    <section className="recent-reports" aria-label="My Recent Interview Plans">
                        <div className="recent-reports__header">
                            <h2>My Recent Interview Plans</h2>
                            <span className="recent-reports__count">{reports.length}</span>
                        </div>
                        <ul className="reports-list">
                            {reports.map((report) => (
                                <li
                                    key={report._id}
                                    className="report-item"
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => navigate(`/interview/${report._id}`)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            navigate(`/interview/${report._id}`);
                                        }
                                    }}
                                >
                                    <h3>{report.title || "Untitled Position"}</h3>
                                    <p className="report-meta">
                                        Generated on {new Date(report.createdAt).toLocaleDateString()}
                                    </p>
                                    <p
                                        className={`match-score ${
                                            report.matchScore >= 80
                                                ? "score--high"
                                                : report.matchScore >= 60
                                                ? "score--mid"
                                                : "score--low"
                                        }`}
                                    >
                                        Match Score: {report.matchScore}%
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </main>

            {/* Page Footer */}
            <footer className="home-footer">
                <a href="#privacy" className="home-footer__link">
                    Privacy Policy
                </a>
                <a href="#terms" className="home-footer__link">
                    Terms of Service
                </a>
                <a href="#help" className="home-footer__link">
                    Help Center
                </a>
            </footer>
        </div>
    );
};

export default Home;
