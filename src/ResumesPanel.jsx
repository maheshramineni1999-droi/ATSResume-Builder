import { useState } from 'react';

export function ResumesPanel({
    resumes,
    activeId,
    dispatch,
    createBlankResume,
    createSampleResume
}) {
    return (
        <>
            <div className="panel-title"><h1>Your Resumes</h1><p>Manage your tailored versions. Data saves in this browser.</p></div>
            <div className="resume-actions">
                <button type="button" className="primary-button" onClick={() => dispatch({ type: 'CREATE', resume: createBlankResume(`Tailored Resume ${resumes.length + 1}`) })}>+ New Blank</button>
                <button type="button" onClick={() => dispatch({ type: 'CREATE', resume: createSampleResume() })}>New from Sample</button>
            </div>
            {resumes.map((resume) => (
                <ResumeListItem
                    key={resume.id}
                    resume={resume}
                    active={resume.id === activeId}
                    onSelect={() => dispatch({ type: 'SWITCH', id: resume.id })}
                    onRename={(title) => dispatch({ type: 'RENAME', id: resume.id, title })}
                    onDuplicate={() => dispatch({ type: 'DUPLICATE', id: resume.id })}
                    onDelete={() => dispatch({ type: 'DELETE', id: resume.id })}
                    canDelete={resumes.length > 1}
                />
            ))}
        </>
    );
}

function ResumeListItem({ resume, active, onSelect, onRename, onDuplicate, onDelete, canDelete }) {
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(resume.title);
    return (
        <article className={`resume-list-item ${active ? 'active' : ''}`}>
            {editing ? (
                <form onSubmit={(event) => {
                    event.preventDefault();
                    if (title.trim()) onRename(title.trim());
                    setEditing(false);
                }}>
                    <input value={title} onChange={(event) => setTitle(event.target.value)} aria-label="Resume title" />
                    <button type="submit">Save</button>
                </form>
            ) : (
                <button type="button" className="resume-select" onClick={onSelect}>
                    <strong>{resume.title}</strong>
                    <small>{resume.personal?.fullName || 'Unnamed'} · Updated {new Date(resume.updatedAt).toLocaleDateString()}</small>
                </button>
            )}
            <div className="entry-actions">
                <button type="button" onClick={() => setEditing(true)}>Rename</button>
                <button type="button" onClick={onDuplicate}>Duplicate</button>
                <button type="button" onClick={onDelete} disabled={!canDelete}>Delete</button>
            </div>
        </article>
    );
}
