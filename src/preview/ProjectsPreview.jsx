import { prioritizeLines } from '../resumeUtils';
import { renderBulletList } from './PreviewHelpers';

export function ProjectsPreview({ projects, jobKeywords }) {
    return (
        <>
            <h3>Projects</h3>
            {projects.map((item, index) => (
                <div className="preview-block" key={index}>
                    <p className="project-title"><strong>{item.title || 'Your Project Title'}</strong></p>
                    <p><strong>Technologies:</strong> {item.tech || 'Your Technologies'}</p>
                    {item.description.trim() ? (
                        <ul className="bullet-list">
                            {renderBulletList(prioritizeLines(item.description, jobKeywords).join('\n'), 40)}
                        </ul>
                    ) : <p>Your Project Description</p>}
                </div>
            ))}
        </>
    );
}
