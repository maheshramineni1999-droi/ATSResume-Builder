export function HobbiesPreview({ hobbies }) {
    return (
        <>
            <h3>Hobbies &amp; Interests</h3>
            <p>{hobbies || 'Your Hobbies & Interests'}</p>
        </>
    );
}
