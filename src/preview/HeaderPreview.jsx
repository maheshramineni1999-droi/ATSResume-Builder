export function HeaderPreview({ name, email, phone, location, linkedin, github }) {
    const contactItems = [email, phone, location, linkedin, github].filter((item) => item.trim());
    return (
        <>
            <h1 className="resume-title">{name || 'Your Name'}</h1>
            <p className="contact-info">
                {contactItems.length > 0 ? contactItems.join(' | ') : 'Your Email | Your Phone | Your Location'}
            </p>
        </>
    );
}
