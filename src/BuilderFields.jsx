export function Field({ label, value, onChange, multiline = false, placeholder = '' }) {
    const Tag = multiline ? 'textarea' : 'input';
    return (
        <label className="builder-field">
            <span>{label}</span>
            <Tag
                value={value || ''}
                placeholder={placeholder}
                onChange={(event) => onChange(event.target.value)}
            />
        </label>
    );
}

export function BulletEditor({ bullets, onChange }) {
    return (
        <div className="bullet-editor">
            <span>Impact bullets</span>
            {bullets.map((bullet, index) => (
                <div className="bullet-edit-row" key={index}>
                    <textarea
                        value={bullet}
                        onChange={(event) => onChange(bullets.map((item, itemIndex) =>
                            itemIndex === index ? event.target.value : item
                        ))}
                        placeholder="Start with an action verb and add measurable impact."
                    />
                    <button
                        type="button"
                        onClick={() => onChange(bullets.filter((_, itemIndex) => itemIndex !== index))}
                        aria-label="Remove bullet"
                    >
                        ×
                    </button>
                </div>
            ))}
            <button type="button" className="text-button" onClick={() => onChange([...bullets, ''])}>
                + Add bullet
            </button>
        </div>
    );
}

export function RangeControl({ label, value, min, max, step, suffix = '', onChange }) {
    return (
        <label className="range-control">
            <span>{label}<strong>{value}{suffix}</strong></span>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(event) => onChange(Number(event.target.value))}
            />
        </label>
    );
}
