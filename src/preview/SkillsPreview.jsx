import { prioritizeLines } from '../resumeUtils';

export function SkillsPreview({ skills, jobKeywords }) {
    return (
        <>
            <h3>Skills</h3>
            {skills.trim() ? (
                <div className="skills-list">
                    {prioritizeLines(skills, jobKeywords).map((line, index) => {
                        const trimmedLine = line.trim();
                        if (!trimmedLine) return null;
                        const parts = trimmedLine.split(':');
                        const category = parts.shift().trim();
                        const skillList = parts.join(':').trim();
                        return (
                            <div className="skill-row" key={index}>
                                <strong>{category || 'Category'}</strong>
                                <span>:</span>
                                <span>{skillList || 'Your skills'}</span>
                            </div>
                        );
                    })}
                </div>
            ) : <p>Your Skills</p>}
        </>
    );
}
