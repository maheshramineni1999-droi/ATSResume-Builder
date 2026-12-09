export function HobbiesSection({ hobbies, setHobbies }) {
    return (
        <div className="section-box">
            <div className="section-card-header"><h2>Hobbies &amp; Interests</h2></div>
            <label htmlFor="resume-hobbies">Interests</label>
            <input
                id="resume-hobbies"
                type="text"
                placeholder="Chess, reading, volunteering"
                value={hobbies}
                onChange={(event) => setHobbies(event.target.value)}
            />
        </div>
    );
}
