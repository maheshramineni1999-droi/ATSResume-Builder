export function ProfileSection({ profile, setProfile }) {
    return (
        <div className="section-box">
            <div className="section-card-header"><h2>Profile</h2></div>
            <label htmlFor="resume-profile">Career summary</label>
            <textarea id="resume-profile" placeholder="Write a concise career summary" value={profile} onChange={(event) => setProfile(event.target.value)} />
        </div>
    );
}
