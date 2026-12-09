import { getMatchCount } from '../resumeUtils';

export function JobTailoringSection({
    jobDescription,
    setJobDescription,
    setJobDescriptionMessage,
    jobDescriptionMessage,
    tailorResumeToJob,
    jobKeywords,
    searchableResumeText
}) {
    return (
        <div className="section-box">
            <div className="section-card-header"><h2>Tailor to a Job</h2></div>
            <label htmlFor="job-description">Job description</label>
            <textarea
                id="job-description"
                placeholder="Paste the job description to prioritize relevant skills and achievements in your preview."
                value={jobDescription}
                onChange={(event) => {
                    setJobDescription(event.target.value);
                    setJobDescriptionMessage('');
                }}
            />
            <button type="button" className="add-btn" onClick={tailorResumeToJob}>
                Tailor Resume Preview
            </button>
            <p className="form-status" aria-live="polite">{jobDescriptionMessage}</p>
            {jobKeywords.length > 0 && (
                <div className="keyword-results" aria-live="polite">
                    <p>
                        <strong>Keywords found in your resume:</strong>{' '}
                        {jobKeywords.filter((keyword) => getMatchCount(searchableResumeText, [keyword]) > 0).join(', ') || 'None yet'}
                    </p>
                    <p>
                        <strong>Not found in your resume:</strong>{' '}
                        {jobKeywords.filter((keyword) => getMatchCount(searchableResumeText, [keyword]) === 0).join(', ') || 'None'}
                    </p>
                    <small>Only include missing keywords if they accurately describe your experience.</small>
                </div>
            )}
        </div>
    );
}
