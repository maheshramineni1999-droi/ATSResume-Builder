import { HeaderPreview } from './preview/HeaderPreview';
import { ProfilePreview } from './preview/ProfilePreview';
import { SkillsPreview } from './preview/SkillsPreview';
import { ExperiencePreview } from './preview/ExperiencePreview';
import { ProjectsPreview } from './preview/ProjectsPreview';
import { EducationPreview } from './preview/EducationPreview';
import { CertificationsPreview } from './preview/CertificationsPreview';
import { HobbiesPreview } from './preview/HobbiesPreview';

export function ResumePreview(props) {
    return (
        <main className="containerRight" aria-label="Live resume preview">
            <HeaderPreview
                name={props.name}
                email={props.email}
                phone={props.phone}
                location={props.location}
                linkedin={props.linkedin}
                github={props.github}
            />
            <ProfilePreview profile={props.profile} />
            <SkillsPreview skills={props.skills} jobKeywords={props.jobKeywords} />
            <ExperiencePreview companies={props.companies} jobKeywords={props.jobKeywords} />
            <ProjectsPreview projects={props.projects} jobKeywords={props.jobKeywords} />
            <EducationPreview educations={props.educations} />
            <CertificationsPreview certifications={props.certifications} />
            <HobbiesPreview hobbies={props.hobbies} />
        </main>
    );
}
