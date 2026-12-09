import { emptyCompany } from '../resumeUtils';

export function ExperienceSection({ companies, setCompanies, updateCompany }) {
    return (
        <div className="section-box">
            <div className="section-card-header"><h2>Experience</h2></div>
            {companies.map((item, index) => (
                <div className="entry-card" key={index}>
                    <div className="section-card-header">
                        <h3>Company {index + 1}</h3>
                        {companies.length > 1 && (
                            <button type="button" className="remove-btn" onClick={() => setCompanies((current) => current.filter((_, itemIndex) => itemIndex !== index))}>Remove</button>
                        )}
                    </div>
                    <label htmlFor={`company-${index}`}>Company</label>
                    <input id={`company-${index}`} type="text" placeholder="Company name" value={item.company} onChange={(event) => updateCompany(index, 'company', event.target.value)} />
                    <label htmlFor={`role-${index}`}>Role</label>
                    <input id={`role-${index}`} type="text" placeholder="Role title" value={item.role} onChange={(event) => updateCompany(index, 'role', event.target.value)} />
                    <label htmlFor={`duration-${index}`}>Duration</label>
                    <input id={`duration-${index}`} type="text" placeholder="Jan 2022 - Present" value={item.duration} onChange={(event) => updateCompany(index, 'duration', event.target.value)} />
                    <label htmlFor={`experience-${index}`}>Roles and responsibilities</label>
                    <textarea id={`experience-${index}`} placeholder="Write each responsibility on a new line" value={item.experience} onChange={(event) => updateCompany(index, 'experience', event.target.value)} />
                </div>
            ))}
            <button type="button" className="add-btn" onClick={() => setCompanies((current) => [...current, emptyCompany()])}>+ Add Another Company</button>
        </div>
    );
}
