export function ResumeActionBar({
    resumeFileInput,
    isLoadingResume,
    loadSampleResume,
    loadResumeFile,
    clearAll
}) {
    return (
        <div className="stickyActionBar">
            <button type="button" className="action-btn secondary" onClick={loadSampleResume} disabled={isLoadingResume}>
                Load Sample Resume
            </button>
            <button
                type="button"
                className="action-btn upload-btn"
                onClick={() => resumeFileInput.current?.click()}
                disabled={isLoadingResume}
            >
                {isLoadingResume ? 'Reading Resume...' : 'Choose Resume File'}
            </button>
            <input
                ref={resumeFileInput}
                className="visually-hidden"
                type="file"
                accept=".txt,.pdf,.docx,text/plain,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                aria-label="Choose a TXT, PDF, or DOCX resume file from your device"
                onChange={loadResumeFile}
            />
            <button type="button" className="action-btn clear" onClick={clearAll} disabled={isLoadingResume}>
                Clear All
            </button>
            <button type="button" className="action-btn print-btn" onClick={() => window.print()}>
                Download / Print PDF
            </button>
        </div>
    );
}
