export function CertificationsPreview({ certifications }) {
    return (
        <>
            <h3>Certifications &amp; Achievements</h3>
            {certifications.trim() ? (
                <ul className="bullet-list">
                    {certifications.split('\n')
                        .filter((line) => line.trim())
                        .map((line, index) => <li key={index}>{line}</li>)}
                </ul>
            ) : <p>Your Certifications &amp; Achievements</p>}
        </>
    );
}
