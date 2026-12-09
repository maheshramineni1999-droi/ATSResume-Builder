import { emptyEducation } from '../resumeUtils';

export function EducationSection({ educations, setEducations, updateEducation }) {
    return (
        <div className="section-box">
            <div className="section-card-header"><h2>Education</h2></div>
            {educations.map((item, index) => (
                <div className="entry-card" key={index}>
                    <div className="section-card-header">
                        <h3>Education {index + 1}</h3>
                        {educations.length > 1 && (
                            <button type="button" className="remove-btn" onClick={() => setEducations((current) => current.filter((_, itemIndex) => itemIndex !== index))}>Remove</button>
                        )}
                    </div>
                    <label htmlFor={`degree-${index}`}>Degree</label>
                    <input id={`degree-${index}`} type="text" placeholder="Degree or qualification" value={item.degree} onChange={(event) => updateEducation(index, 'degree', event.target.value)} />
                    <label htmlFor={`college-${index}`}>College / University</label>
                    <input id={`college-${index}`} type="text" placeholder="Institution name" value={item.college} onChange={(event) => updateEducation(index, 'college', event.target.value)} />
                    <label htmlFor={`year-${index}`}>Year</label>
                    <input id={`year-${index}`} type="text" placeholder="2020 - 2024" value={item.year} onChange={(event) => updateEducation(index, 'year', event.target.value)} />
                    <label htmlFor={`score-${index}`}>CGPA / Score</label>
                    <input id={`score-${index}`} type="text" placeholder="8.5 CGPA" value={item.score} onChange={(event) => updateEducation(index, 'score', event.target.value)} />
                </div>
            ))}
            <button type="button" className="add-btn" onClick={() => setEducations((current) => [...current, emptyEducation()])}>+ Add Another Education</button>
        </div>
    );
}
