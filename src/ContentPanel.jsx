import {
    ArrowDown,
    ArrowUp,
    ChevronDown,
    ChevronUp,
    Eye,
    EyeOff,
    GripVertical,
    Trash2
} from 'lucide-react';
import { BulletEditor, Field } from './BuilderFields';
import { CONTENT_SECTION_TITLES } from './BuilderConstants';

export function ContentPanel({
    activeResume,
    expandedSections,
    expandedEntries,
    toggleSection,
    toggleEntry,
    patchResume,
    updatePersonal,
    updateEntry,
    addEntry,
    moveEntry,
    dropSection,
    dropEntry,
    dragSectionIndex,
    dragEntryInfo
}) {
    const sectionEditor = (section) => {
        if (section === 'summary') {
            return (
                <Field
                    label="Professional summary"
                    value={activeResume.summary}
                    multiline
                    onChange={(value) => patchResume({ summary: value })}
                    placeholder="Summarize your experience and impact in 25–80 words."
                />
            );
        }

        const entries = activeResume[section] || [];
        return (
            <>
                {entries.map((entry, index) => (
                    <article
                        className={`builder-entry ${entry.visible ? '' : 'entry-hidden'}`}
                        key={entry.id}
                        draggable
                        onDragStart={(event) => {
                            event.stopPropagation();
                            dragEntryInfo.current = { section, index };
                        }}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            dropEntry(section, index);
                        }}
                    >
                        <header className="builder-entry-head">
                            <button type="button" className="entry-title-button" onClick={() => toggleEntry(entry.id)}>
                                <GripVertical size={15} />
                                <span>
                                    <strong>{entry.role || entry.name || entry.category || entry.institution || `Entry ${index + 1}`}</strong>
                                    {(entry.company || entry.startDate || entry.endDate) && (
                                        <small>{[entry.company, entry.startDate, entry.endDate].filter(Boolean).join(' · ')}</small>
                                    )}
                                </span>
                            </button>
                            <div className="entry-actions">
                                <button type="button" onClick={() => moveEntry(section, index, -1)} disabled={index === 0} aria-label="Move up"><ArrowUp size={13} /></button>
                                <button type="button" onClick={() => moveEntry(section, index, 1)} disabled={index === entries.length - 1} aria-label="Move down"><ArrowDown size={13} /></button>
                                <button type="button" onClick={() => updateEntry(section, entry.id, { visible: !entry.visible })} aria-label={entry.visible ? 'Hide entry' : 'Show entry'}>
                                    {entry.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                                </button>
                                <button type="button" onClick={() => patchResume({ [section]: entries.filter((item) => item.id !== entry.id) })} aria-label="Delete entry"><Trash2 size={13} /></button>
                                <button type="button" onClick={() => toggleEntry(entry.id)} aria-label={expandedEntries[entry.id] ? 'Collapse entry' : 'Expand entry'}>
                                    {expandedEntries[entry.id] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                </button>
                            </div>
                        </header>
                        {expandedEntries[entry.id] && (
                            <div className="entry-fields">
                                {section === 'skills' && <>
                                    <Field label="Category" value={entry.category} onChange={(value) => updateEntry(section, entry.id, { category: value })} />
                                    <Field label="Skills (comma-separated)" value={entry.items} onChange={(value) => updateEntry(section, entry.id, { items: value })} />
                                </>}
                                {section === 'experience' && <>
                                    <div className="builder-grid">
                                        <Field label="Role" value={entry.role} onChange={(value) => updateEntry(section, entry.id, { role: value })} />
                                        <Field label="Company" value={entry.company} onChange={(value) => updateEntry(section, entry.id, { company: value })} />
                                        <Field label="Location" value={entry.location} onChange={(value) => updateEntry(section, entry.id, { location: value })} />
                                        <Field label="Start date" value={entry.startDate} onChange={(value) => updateEntry(section, entry.id, { startDate: value })} placeholder="Mar 2023" />
                                        <Field label="End date" value={entry.endDate} onChange={(value) => updateEntry(section, entry.id, { endDate: value })} placeholder="Present" />
                                    </div>
                                    <BulletEditor bullets={entry.bullets || ['']} onChange={(bullets) => updateEntry(section, entry.id, { bullets })} />
                                </>}
                                {section === 'projects' && <>
                                    <Field label="Project name" value={entry.name} onChange={(value) => updateEntry(section, entry.id, { name: value })} />
                                    <div className="builder-grid">
                                        <Field label="Technologies" value={entry.techStack} onChange={(value) => updateEntry(section, entry.id, { techStack: value })} />
                                        <Field label="Link" value={entry.link} onChange={(value) => updateEntry(section, entry.id, { link: value })} />
                                        <Field label="Start date" value={entry.startDate} onChange={(value) => updateEntry(section, entry.id, { startDate: value })} />
                                        <Field label="End date" value={entry.endDate} onChange={(value) => updateEntry(section, entry.id, { endDate: value })} />
                                    </div>
                                    <BulletEditor bullets={entry.bullets || ['']} onChange={(bullets) => updateEntry(section, entry.id, { bullets })} />
                                </>}
                                {section === 'education' && <>
                                    <Field label="Institution" value={entry.institution} onChange={(value) => updateEntry(section, entry.id, { institution: value })} />
                                    <Field label="Degree" value={entry.degree} onChange={(value) => updateEntry(section, entry.id, { degree: value })} />
                                    <div className="builder-grid">
                                        <Field label="Location" value={entry.location} onChange={(value) => updateEntry(section, entry.id, { location: value })} />
                                        <Field label="Start date" value={entry.startDate} onChange={(value) => updateEntry(section, entry.id, { startDate: value })} />
                                        <Field label="End date" value={entry.endDate} onChange={(value) => updateEntry(section, entry.id, { endDate: value })} />
                                    </div>
                                    <Field label="GPA / coursework" value={entry.details} onChange={(value) => updateEntry(section, entry.id, { details: value })} />
                                </>}
                                {section === 'certifications' && <>
                                    <Field label="Certification" value={entry.name} onChange={(value) => updateEntry(section, entry.id, { name: value })} />
                                    <div className="builder-grid">
                                        <Field label="Issuer" value={entry.issuer} onChange={(value) => updateEntry(section, entry.id, { issuer: value })} />
                                        <Field label="Date" value={entry.date} onChange={(value) => updateEntry(section, entry.id, { date: value })} />
                                    </div>
                                </>}
                            </div>
                        )}
                    </article>
                ))}
                <button type="button" className="builder-add" onClick={() => addEntry(section)}>
                    + Add {section === 'skills' ? 'Skill Group' : section === 'experience' ? 'Work Experience' : section === 'projects' ? 'Project' : section === 'education' ? 'Education' : 'Certification'}
                </button>
            </>
        );
    };

    return (
        <>
            <div className="panel-title"><h1>Resume Content</h1><p>Drag sections or entries to reorder. Toggle visibility to tailor for a role.</p></div>
            <section className="builder-section">
                <button type="button" className="personal-section-title" onClick={() => toggleSection('personal')}>
                    <span><strong>Personal Details</strong><small>{activeResume.personal.fullName || 'Add name & contact info'}</small></span>
                    {expandedSections.personal ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                </button>
                {expandedSections.personal && (
                    <div className="personal-fields">
                        <div className="builder-grid">
                            {Object.entries({ fullName: 'Full name', roleTitle: 'Headline / role', email: 'Email', phone: 'Phone', location: 'Location', linkedin: 'LinkedIn', github: 'GitHub' }).map(([field, label]) => (
                                <Field key={field} label={label} value={activeResume.personal[field]} onChange={(value) => updatePersonal(field, value)} />
                            ))}
                        </div>
                    </div>
                )}
            </section>
            {activeResume.sectionOrder.map((section, index) => (
                <section
                    className={`builder-section ${activeResume.sectionVisibility[section] ? '' : 'section-hidden'}`}
                    key={section}
                    draggable
                    onDragStart={() => { dragSectionIndex.current = index; }}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => { event.preventDefault(); event.stopPropagation(); dropSection(index); }}
                >
                    <div className="section-title-row">
                        <GripVertical className="section-grip" size={16} />
                        <button type="button" className="section-toggle" onClick={() => toggleSection(section)}>
                            <h2>{CONTENT_SECTION_TITLES[section]}</h2>
                            {Array.isArray(activeResume[section]) && <span className="entry-count">{activeResume[section].length}</span>}
                        </button>
                        <div className="entry-actions">
                            <button type="button" onClick={() => {
                                const order = [...activeResume.sectionOrder];
                                if (index > 0) [order[index - 1], order[index]] = [order[index], order[index - 1]];
                                patchResume({ sectionOrder: order });
                            }} disabled={index === 0} aria-label="Move section up"><ArrowUp size={14} /></button>
                            <button type="button" onClick={() => {
                                const order = [...activeResume.sectionOrder];
                                if (index < order.length - 1) [order[index + 1], order[index]] = [order[index], order[index + 1]];
                                patchResume({ sectionOrder: order });
                            }} disabled={index === activeResume.sectionOrder.length - 1} aria-label="Move section down"><ArrowDown size={14} /></button>
                            <button type="button" onClick={() => patchResume({ sectionVisibility: { ...activeResume.sectionVisibility, [section]: !activeResume.sectionVisibility[section] } })} aria-label={activeResume.sectionVisibility[section] ? 'Hide section' : 'Show section'}>
                                {activeResume.sectionVisibility[section] ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                            <button type="button" onClick={() => toggleSection(section)} aria-label={expandedSections[section] ? 'Collapse section' : 'Expand section'}>
                                {expandedSections[section] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>
                        </div>
                    </div>
                    {expandedSections[section] && <div className="section-content">{sectionEditor(section)}</div>}
                </section>
            ))}
        </>
    );
}
