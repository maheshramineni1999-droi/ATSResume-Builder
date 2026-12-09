import { prioritizeLines } from '../resumeUtils';
import { renderBulletList } from './PreviewHelpers';

export function ExperiencePreview({ companies, jobKeywords }) {
    return (
        <>
            <h3>Experience</h3>
            {companies.map((item, index) => (
                <div className="preview-block" key={index}>
                    <div className="experience-header">
                        <p><strong>Company:</strong> {item.company || 'Your Company'}</p>
                        <p className="duration">{item.duration || 'Your Duration'}</p>
                    </div>
                    <p><strong>Role:</strong> {item.role || 'Your Role'}</p>
                    <p><strong>Roles and Responsibilities:</strong></p>
                    {item.experience.trim() ? (
                        <ul className="bullet-list">
                            {renderBulletList(prioritizeLines(item.experience, jobKeywords).join('\n'))}
                        </ul>
                    ) : <p>Your Experience</p>}
                </div>
            ))}
        </>
    );
}
