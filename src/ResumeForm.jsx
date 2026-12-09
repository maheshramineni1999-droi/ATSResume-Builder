import { ResumeActionBar } from './form/ResumeActionBar';
import { JobTailoringSection } from './form/JobTailoringSection';
import { HeaderContactSection } from './form/HeaderContactSection';
import { ProfileSection } from './form/ProfileSection';
import { SkillsSection } from './form/SkillsSection';
import { ExperienceSection } from './form/ExperienceSection';
import { ProjectsSection } from './form/ProjectsSection';
import { EducationSection } from './form/EducationSection';
import { CertificationsSection } from './form/CertificationsSection';
import { HobbiesSection } from './form/HobbiesSection';

export function ResumeForm(props) {
    return (
        <section className="containerLeft" aria-label="Resume information form">
            <ResumeActionBar
                resumeFileInput={props.resumeFileInput}
                isLoadingResume={props.isLoadingResume}
                loadSampleResume={props.loadSampleResume}
                loadResumeFile={props.loadResumeFile}
                clearAll={props.clearAll}
            />

            <div className="form-content">
                <p className="form-intro">
                    Enter your information or import a TXT, PDF, or DOCX resume from your device. No app-imposed file-size limit; processing depends on your browser's available memory.
                </p>
                <p className="form-status" aria-live="polite">{props.resumeFileMessage}</p>

                <JobTailoringSection
                    jobDescription={props.jobDescription}
                    setJobDescription={props.setJobDescription}
                    setJobDescriptionMessage={props.setJobDescriptionMessage}
                    jobDescriptionMessage={props.jobDescriptionMessage}
                    tailorResumeToJob={props.tailorResumeToJob}
                    jobKeywords={props.jobKeywords}
                    searchableResumeText={props.searchableResumeText}
                />
                <HeaderContactSection
                    name={props.name} setName={props.setName}
                    email={props.email} setEmail={props.setEmail}
                    phone={props.phone} setPhone={props.setPhone}
                    location={props.location} setLocation={props.setLocation}
                    linkedin={props.linkedin} setLinkedin={props.setLinkedin}
                    github={props.github} setGithub={props.setGithub}
                />
                <ProfileSection profile={props.profile} setProfile={props.setProfile} />
                <SkillsSection skills={props.skills} setSkills={props.setSkills} />
                <ExperienceSection
                    companies={props.companies}
                    setCompanies={props.setCompanies}
                    updateCompany={props.updateCompany}
                />
                <ProjectsSection
                    projects={props.projects}
                    setProjects={props.setProjects}
                    updateProject={props.updateProject}
                />
                <EducationSection
                    educations={props.educations}
                    setEducations={props.setEducations}
                    updateEducation={props.updateEducation}
                />
                <CertificationsSection
                    certifications={props.certifications}
                    setCertifications={props.setCertifications}
                />
                <HobbiesSection hobbies={props.hobbies} setHobbies={props.setHobbies} />
            </div>
        </section>
    );
}
