export function SkillsSection({ skills, setSkills }) {
    return (
        <div className="section-box">
            <div className="section-card-header"><h2>Skills</h2></div>
            <label htmlFor="resume-skills">One category per line</label>
            <textarea id="resume-skills" placeholder={'Programming Languages : Java, Python\nFrameworks : React, Spring Boot'} value={skills} onChange={(event) => setSkills(event.target.value)} />
        </div>
    );
}
