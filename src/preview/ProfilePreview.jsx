export function ProfilePreview({ profile }) {
    return (
        <>
            <h3>Profile</h3>
            <p className="profile">{profile || 'Your Profile'}</p>
        </>
    );
}
