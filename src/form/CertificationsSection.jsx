export function CertificationsSection({ certifications, setCertifications }) {
    return (
        <div className="section-box">
            <div className="section-card-header"><h2>Certifications &amp; Achievements</h2></div>
            <label htmlFor="resume-certifications">One item per line</label>
            <textarea
                id="resume-certifications"
                placeholder="Add a certification or achievement on each line"
                value={certifications}
                onChange={(event) => setCertifications(event.target.value)}
            />
        </div>
    );
}
