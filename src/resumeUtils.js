export const emptyCompany = () => ({ company: '', role: '', duration: '', experience: '' });
export const emptyProject = () => ({ title: '', tech: '', description: '' });
export const emptyEducation = () => ({ degree: '', college: '', year: '', score: '' });

export const supportedResumeExtensions = new Set(['txt', 'pdf', 'docx']);

const jobDescriptionStopWords = new Set([
    'and', 'are', 'but', 'for', 'from', 'have', 'into', 'our', 'that', 'the',
    'their', 'this', 'with', 'you', 'your', 'will', 'years', 'year', 'work',
    'working', 'experience', 'skills', 'ability', 'strong', 'required',
    'preferred', 'including', 'using', 'such', 'well', 'role', 'team'
]);

export function getJobKeywords(description) {
    return [...new Set(
        description
            .toLowerCase()
            .match(/[a-z][a-z+#.-]*/g)
            ?.filter((word) => word.length > 2 && !jobDescriptionStopWords.has(word)) ?? []
    )].slice(0, 30);
}

export function getMatchCount(text, keywords) {
    const searchableText = text.toLowerCase();
    return keywords.filter((keyword) => searchableText.includes(keyword)).length;
}

export function prioritizeLines(text, keywords) {
    return text.split('\n')
        .map((line, index) => ({ line, index, matches: getMatchCount(line, keywords) }))
        .sort((left, right) => right.matches - left.matches || left.index - right.index)
        .map(({ line }) => line);
}

export function readResumeSections(text) {
    const sections = {};
    const headings = {
        profile: /^(summary|professional summary|profile|objective|career objective)$/i,
        skills: /^(skills|technical skills|core skills|technologies)$/i,
        experience: /^(experience|work experience|professional experience|employment history)$/i,
        projects: /^(projects|personal projects|key projects)$/i,
        education: /^(education|academic background)$/i,
        certifications: /^(certifications|certificates|achievements)$/i,
        hobbies: /^(interests|hobbies)$/i
    };
    let activeSection = '';

    text.split(/\r?\n/).forEach((line) => {
        const trimmedLine = line.trim();
        const headingText = trimmedLine.replace(/:$/, '');
        const heading = Object.entries(headings).find(([, pattern]) => pattern.test(headingText));

        if (heading) {
            activeSection = heading[0];
        } else if (activeSection && trimmedLine) {
            sections[activeSection] = [...(sections[activeSection] ?? []), trimmedLine];
        }
    });

    return Object.fromEntries(
        Object.entries(sections).map(([section, lines]) => [section, lines.join('\n')])
    );
}

export async function extractResumeText(file, extension) {
    if (extension === 'txt') return file.text();

    if (extension === 'docx') {
        const mammothModule = await import('mammoth/mammoth.browser.js');
        const mammoth = mammothModule.default ?? mammothModule;
        const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
        return result.value;
    }

    if (extension === 'pdf') {
        const [pdfjs, worker] = await Promise.all([
            import('pdfjs-dist'),
            import('pdfjs-dist/build/pdf.worker.min.mjs?url')
        ]);
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
        const loadingTask = pdfjs.getDocument({ data: await file.arrayBuffer() });
        const document = await loadingTask.promise;

        try {
            const pages = [];
            for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
                const page = await document.getPage(pageNumber);
                const content = await page.getTextContent();
                pages.push(content.items.map((item) => {
                    if (!('str' in item)) return '';
                    return `${item.str}${item.hasEOL ? '\n' : ' '}`;
                }).join(''));
            }
            return pages.join('\n');
        } finally {
            await loadingTask.destroy();
        }
    }

    throw new Error(`Unsupported resume format: .${extension}`);
}
