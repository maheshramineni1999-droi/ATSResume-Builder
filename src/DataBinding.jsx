import { useRef, useState } from 'react';
import './databinding.css';
import { ResumeForm } from './ResumeForm';
import { ResumePreview } from './ResumePreview';
import { sampleResume } from './sampleResume';
import {
    emptyCompany,
    emptyProject,
    emptyEducation,
    supportedResumeExtensions,
    getJobKeywords,
    readResumeSections,
    extractResumeText
} from './resumeUtils';

export function DataBinding() {
    const resumeFileInput = useRef(null);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [location, setLocation] = useState('');
    const [linkedin, setLinkedin] = useState('');
    const [github, setGithub] = useState('');
    const [profile, setProfile] = useState('');
    const [skills, setSkills] = useState('');
    const [companies, setCompanies] = useState([emptyCompany()]);
    const [projects, setProjects] = useState([emptyProject()]);
    const [educations, setEducations] = useState([emptyEducation()]);
    const [certifications, setCertifications] = useState('');
    const [hobbies, setHobbies] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const [jobKeywords, setJobKeywords] = useState([]);
    const [resumeFileMessage, setResumeFileMessage] = useState('');
    const [jobDescriptionMessage, setJobDescriptionMessage] = useState('');
    const [isLoadingResume, setIsLoadingResume] = useState(false);

    async function loadResumeFile(event) {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (!file) return;

        const extension = file.name.split('.').pop()?.toLowerCase();
        if (!extension || !supportedResumeExtensions.has(extension)) {
            setResumeFileMessage('Choose a .txt, .pdf, or .docx resume file.');
            return;
        }

        setIsLoadingResume(true);
        setResumeFileMessage(`Reading ${file.name} on this device...`);

        try {
            const text = await extractResumeText(file, extension);
            if (!text.trim()) {
                setResumeFileMessage(
                    'No readable text was found. Scanned or image-only PDFs need OCR; try a text-based PDF or DOCX.'
                );
                return;
            }

            const sections = readResumeSections(text);
            clearResumeFields();
            setJobKeywords([]);
            const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
            const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
            const phoneMatch = text.match(/(?:\+\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-]?)?\d{3,4}[\s.-]?\d{4}/);
            const linkedinMatch = text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/\S+/i);
            const githubMatch = text.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/\S+/i);
            const firstLine = lines.find((line) => !line.includes('@') && !line.includes(':'));

            if (firstLine && firstLine.length <= 80) setName(firstLine);
            if (emailMatch) setEmail(emailMatch[0]);
            if (phoneMatch) setPhone(phoneMatch[0].trim());
            if (linkedinMatch) setLinkedin(linkedinMatch[0].replace(/^https?:\/\/(www\.)?/i, ''));
            if (githubMatch) setGithub(githubMatch[0].replace(/^https?:\/\/(www\.)?/i, ''));
            if (sections.profile) setProfile(sections.profile);
            if (sections.skills) {
                setSkills(sections.skills.includes(':')
                    ? sections.skills
                    : `Skills : ${sections.skills.split('\n').join(', ')}`);
            }
            if (sections.experience) setCompanies([{ ...emptyCompany(), experience: sections.experience }]);
            if (sections.projects) setProjects([{ ...emptyProject(), description: sections.projects }]);
            if (sections.education) setEducations([{ ...emptyEducation(), degree: sections.education }]);
            if (sections.certifications) setCertifications(sections.certifications);
            if (sections.hobbies) setHobbies(sections.hobbies);
            setResumeFileMessage(
                `${file.name} loaded. Check the fields and fill in any details that could not be identified.`
            );
        } catch (error) {
            const reason = error instanceof Error ? error.message : 'Unexpected parser error.';
            setResumeFileMessage(
                `Could not read ${file.name}. Ensure it is a valid, text-based PDF, DOCX, or TXT file. ${reason}`
            );
        } finally {
            setIsLoadingResume(false);
        }
    }

    function tailorResumeToJob() {
        if (!jobDescription.trim()) {
            setJobKeywords([]);
            setJobDescriptionMessage('Add a job description before tailoring the resume.');
            return;
        }

        const keywords = getJobKeywords(jobDescription);
        setJobKeywords(keywords);
        setJobDescriptionMessage(
            keywords.length
                ? 'Preview reordered using matching details already in your resume. No new claims were added.'
                : 'No searchable keywords found. Add more detail to the job description and try again.'
        );
    }

    function loadSampleResume() {
        setName(sampleResume.name);
        setEmail(sampleResume.email);
        setPhone(sampleResume.phone);
        setLocation(sampleResume.location);
        setLinkedin(sampleResume.linkedin);
        setGithub(sampleResume.github);
        setProfile(sampleResume.profile);
        setSkills(sampleResume.skills);
        setCompanies(sampleResume.companies);
        setProjects(sampleResume.projects);
        setEducations(sampleResume.educations);
        setCertifications(sampleResume.certifications);
        setHobbies(sampleResume.hobbies);
        setJobKeywords([]);
        setJobDescriptionMessage('');
        setResumeFileMessage('');
    }

    function clearResumeFields() {
        setName('');
        setEmail('');
        setPhone('');
        setLocation('');
        setLinkedin('');
        setGithub('');
        setProfile('');
        setSkills('');
        setCompanies([emptyCompany()]);
        setProjects([emptyProject()]);
        setEducations([emptyEducation()]);
        setCertifications('');
        setHobbies('');
        setJobKeywords([]);
    }

    function clearAll() {
        clearResumeFields();
        setJobDescription('');
        setJobDescriptionMessage('');
        setResumeFileMessage('');
    }

    function updateCompany(index, field, value) {
        setCompanies((current) =>
            current.map((company, itemIndex) =>
                itemIndex === index ? { ...company, [field]: value } : company
            )
        );
    }

    function updateProject(index, field, value) {
        setProjects((current) =>
            current.map((project, itemIndex) =>
                itemIndex === index ? { ...project, [field]: value } : project
            )
        );
    }

    function updateEducation(index, field, value) {
        setEducations((current) =>
            current.map((education, itemIndex) =>
                itemIndex === index ? { ...education, [field]: value } : education
            )
        );
    }

    const searchableResumeText = [
        profile,
        skills,
        ...companies.map((item) => item.experience),
        ...projects.map((item) => item.description)
    ].join(' ');

    const formProps = {
        resumeFileInput,
        isLoadingResume,
        loadSampleResume,
        loadResumeFile,
        clearAll,
        resumeFileMessage,
        jobDescription,
        setJobDescription,
        setJobDescriptionMessage,
        jobDescriptionMessage,
        tailorResumeToJob,
        jobKeywords,
        searchableResumeText,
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
        setGithub,
        profile,
        setProfile,
        skills,
        setSkills,
        companies,
        setCompanies,
        updateCompany,
        projects,
        setProjects,
        updateProject,
        educations,
        setEducations,
        updateEducation,
        certifications,
        setCertifications,
        hobbies,
        setHobbies
    };

    const previewProps = {
        name,
        email,
        phone,
        location,
        linkedin,
        github,
        profile,
        skills,
        companies,
        projects,
        educations,
        certifications,
        hobbies,
        jobKeywords
    };

    return (
        <div className="containerWrapper">
            <ResumeForm {...formProps} />
            <ResumePreview {...previewProps} />
        </div>
    );
}
