import { RotateCcw } from 'lucide-react';
import { RangeControl } from './BuilderFields';
import { DEFAULT_SETTINGS } from './BuilderConstants';

export function CustomizePanel({ settings, updateSettings }) {
    return (
        <>
            <div className="panel-title customize-heading">
                <div><h1>ATS-Safe Design Controls</h1><p>Strictly bounded to enterprise parser-safe typography and spacing.</p></div>
                <button type="button" onClick={() => updateSettings(DEFAULT_SETTINGS)} title="Reset design"><RotateCcw size={16} /></button>
            </div>
            <section className="builder-section customize-card">
                <h2>Font Family (ATS-Safe)</h2>
                <div className="font-options">
                    {[['Inter', 'Inter, sans-serif'], ['Calibri', 'Calibri, sans-serif'], ['Arial', 'Arial, sans-serif'], ['Georgia', 'Georgia, serif'], ['Times New Roman', "'Times New Roman', serif"]].map(([label, value]) => (
                        <button key={label} type="button" className={settings.fontFamily === value ? 'chosen' : ''} style={{ fontFamily: value }} onClick={() => updateSettings({ fontFamily: value })}>{label}</button>
                    ))}
                </div>
            </section>
            <section className="builder-section customize-card">
                <h2>Typography &amp; Spacing</h2>
                <RangeControl label="Font Size" value={settings.fontSize} min={9.5} max={11.5} step={0.5} suffix="pt" onChange={(fontSize) => updateSettings({ fontSize })} />
                <RangeControl label="Line Height" value={settings.lineHeight} min={1.15} max={1.5} step={0.05} onChange={(lineHeight) => updateSettings({ lineHeight })} />
                <RangeControl label="Page Margin" value={settings.margin} min={0.4} max={0.8} step={0.05} suffix="in" onChange={(margin) => updateSettings({ margin })} />
            </section>
            <section className="builder-section customize-card">
                <div className="customize-option">
                    <h2>Header Alignment</h2>
                    <div className="option-pair">
                        {[['left', 'Left Aligned'], ['center', 'Center Aligned']].map(([value, label]) => (
                            <button key={value} type="button" className={settings.alignment === value ? 'chosen' : ''} onClick={() => updateSettings({ alignment: value })}>{label}</button>
                        ))}
                    </div>
                </div>
                <div className="customize-option">
                    <h2>Section Heading Style</h2>
                    <div className="option-pair">
                        {[['border', 'Uppercase + Border'], ['bold', 'Clean Bold']].map(([value, label]) => (
                            <button key={value} type="button" className={settings.headingStyle === value ? 'chosen' : ''} onClick={() => updateSettings({ headingStyle: value })}>{label}</button>
                        ))}
                    </div>
                </div>
                <div className="customize-option">
                    <h2>Accent Color (High-Contrast Only)</h2>
                    <div className="accent-options">
                        {[['Charcoal', '#111827'], ['Executive Navy', '#1e3a5f'], ['Slate Gray', '#334155'], ['Deep Indigo', '#312e81'], ['Forest Green', '#14532d'], ['Burgundy', '#6b1d2f']].map(([label, value]) => (
                            <button key={value} type="button" className={settings.accent === value ? 'chosen' : ''} onClick={() => updateSettings({ accent: value })}><span style={{ backgroundColor: value }} />{label}</button>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
