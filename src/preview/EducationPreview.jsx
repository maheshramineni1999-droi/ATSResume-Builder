export function EducationPreview({ educations }) {
    return (
        <>
            <h3>Education</h3>
            {educations.map((item, index) => (
                <div className="preview-block" key={index}>
                    <div className="experience-header">
                        <p><strong>{item.degree || 'Your Degree'}</strong></p>
                        <p className="duration">{item.year || 'Your Year'}</p>
                    </div>
                    <div className="experience-header">
                        <p>{item.college || 'Your College / University'}</p>
                        {item.score.trim() && <p><strong>CGPA / Score:</strong> {item.score}</p>}
                    </div>
                </div>
            ))}
        </>
    );
}
