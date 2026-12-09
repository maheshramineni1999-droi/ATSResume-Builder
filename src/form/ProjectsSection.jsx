import { emptyProject } from '../resumeUtils';

export function ProjectsSection({ projects, setProjects, updateProject }) {
    return (
        <div className="section-box">
            <div className="section-card-header"><h2>Projects</h2></div>
            {projects.map((item, index) => (
                <div className="entry-card" key={index}>
                    <div className="section-card-header">
                        <h3>Project {index + 1}</h3>
                        {projects.length > 1 && (
                            <button type="button" className="remove-btn" onClick={() => setProjects((current) => current.filter((_, itemIndex) => itemIndex !== index))}>Remove</button>
                        )}
                    </div>
                    <label htmlFor={`project-title-${index}`}>Project title</label>
                    <input id={`project-title-${index}`} type="text" placeholder="Project name" value={item.title} onChange={(event) => updateProject(index, 'title', event.target.value)} />
                    <label htmlFor={`project-tech-${index}`}>Technologies</label>
                    <input id={`project-tech-${index}`} type="text" placeholder="React, JavaScript, PostgreSQL" value={item.tech} onChange={(event) => updateProject(index, 'tech', event.target.value)} />
                    <label htmlFor={`project-description-${index}`}>Project description</label>
                    <textarea id={`project-description-${index}`} placeholder="Write each project highlight on a new line" value={item.description} onChange={(event) => updateProject(index, 'description', event.target.value)} />
                </div>
            ))}
            <button type="button" className="add-btn" onClick={() => setProjects((current) => [...current, emptyProject()])}>+ Add Another Project</button>
        </div>
    );
}
