import { Field } from './BuilderFields';

const SAMPLE_JOB_DESCRIPTION = 'Senior Frontend Engineer. Requirements: React, TypeScript, JavaScript, Node.js, REST APIs, PostgreSQL, AWS, Docker, CI/CD, automated testing, performance optimization, accessibility, and Agile collaboration.';

export function AtsCheckPanel({ ats, jobDescription, setJobDescription }) {
    return (
        <>
            <div className="panel-title"><h1>ATS Compliance Audit</h1><p>Improve parser readiness and keyword coverage.</p></div>
            <section className="builder-section score-card">
                <strong className="score-number">{ats.score}%</strong>
                <span>Resume readiness score</span>
                <progress max="100" value={ats.score} />
            </section>
            <section className="builder-section ats-checklist">
                {ats.checks.map((check) => (
                    <div className="ats-check" key={check.label}>
                        <span className={`ats-check-icon ${check.points === check.max ? 'passed' : ''}`}>
                            {check.points === check.max ? '✓' : '!'}
                        </span>
                        <div><strong>{check.label}</strong><small>{check.detail}</small></div>
                        <span className="ats-check-points">{check.points}/{check.max}</span>
                    </div>
                ))}
            </section>
            <section className="builder-section">
                <div className="section-title-row">
                    <h2>Job Description Match</h2>
                    <button type="button" onClick={() => setJobDescription('')}>Clear</button>
                </div>
                <button type="button" className="text-button sample-jd-button" onClick={() => setJobDescription(SAMPLE_JOB_DESCRIPTION)}>
                    Load sample job description
                </button>
                <Field
                    label="Paste target job description"
                    value={jobDescription}
                    multiline
                    onChange={setJobDescription}
                    placeholder="Paste a job description to compare relevant terms."
                />
                {ats.total > 0 && <>
                    <p className="match-rate">Matched {ats.matched.length} of {ats.total} terms ({Math.round(ats.matched.length / ats.total * 100)}%)</p>
                    <p><strong>Matched:</strong> {ats.matched.join(', ') || 'None'}</p>
                    <p><strong>Missing:</strong> {ats.missing.join(', ') || 'None'}</p>
                </>}
            </section>
        </>
    );
}
