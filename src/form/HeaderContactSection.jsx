export function HeaderContactSection({
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    location,
    setLocation,
    linkedin,
    setLinkedin,
    github,
    setGithub
}) {
    return (
        <div className="section-box">
            <div className="section-card-header"><h2>Header &amp; Contact</h2></div>
            <label htmlFor="resume-name">Name</label>
            <input id="resume-name" type="text" placeholder="Your full name" value={name} onChange={(event) => setName(event.target.value)} />
            <label htmlFor="resume-email">Email</label>
            <input id="resume-email" type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
            <label htmlFor="resume-phone">Phone</label>
            <input id="resume-phone" type="text" placeholder="+1 555 123 4567" value={phone} onChange={(event) => setPhone(event.target.value)} />
            <label htmlFor="resume-location">Location</label>
            <input id="resume-location" type="text" placeholder="City, Country" value={location} onChange={(event) => setLocation(event.target.value)} />
            <label htmlFor="resume-linkedin">LinkedIn</label>
            <input id="resume-linkedin" type="text" placeholder="linkedin.com/in/username" value={linkedin} onChange={(event) => setLinkedin(event.target.value)} />
            <label htmlFor="resume-github">GitHub</label>
            <input id="resume-github" type="text" placeholder="github.com/username" value={github} onChange={(event) => setGithub(event.target.value)} />
        </div>
    );
}
