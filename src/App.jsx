import { useEffect, useMemo, useReducer, useRef, useState } from 'react'
import {
  Copy,
  Download,
  FileCode2,
  FileText,
  FolderOpen,
  Printer,
  Redo2,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Undo2,
  Upload,
} from 'lucide-react'
import './databinding.css'
import { ContentPanel } from './ContentPanel'
import { CustomizePanel } from './CustomizePanel'
import { DEFAULT_SETTINGS } from './BuilderConstants'
import { AtsCheckPanel } from './AtsCheckPanel'
import { ResumesPanel } from './ResumesPanel'

const STORAGE_KEY = 'flowats_resume_builder_v1'
const SECTION_ORDER = ['summary', 'skills', 'experience', 'projects', 'education', 'certifications']
const SECTION_TITLES = {
  summary: 'Professional Summary',
  skills: 'Technical Skills',
  experience: 'Work Experience',
  projects: 'Projects',
  education: 'Education',
  certifications: 'Certifications',
}
const KEYWORD_STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'for', 'from', 'have',
  'in', 'into', 'is', 'it', 'of', 'on', 'or', 'our', 'that', 'the', 'their',
  'this', 'to', 'using', 'was', 'were', 'with', 'you', 'your', 'years', 'year',
  'ability', 'experience', 'including', 'preferred', 'required', 'requirements',
  'role', 'skills', 'such', 'team', 'well', 'will', 'work', 'working',
])
const ACTION_VERBS = new Set([
  'architected', 'automated', 'built', 'collaborated', 'consolidated', 'created', 'cut',
  'decreased', 'delivered', 'deployed', 'designed', 'developed', 'drove', 'eliminated',
  'engineered', 'enhanced', 'established', 'executed', 'expanded', 'expedited', 'generated',
  'implemented', 'improved', 'increased', 'initiated', 'integrated', 'launched', 'led',
  'maintained', 'mentored', 'migrated', 'modernized', 'optimized', 'orchestrated', 'produced',
  'reduced', 'refactored', 'redesigned', 'resolved', 'scaled', 'shipped', 'simplified',
  'spearheaded', 'standardized', 'streamlined', 'strengthened', 'transformed', 'upgraded',
])

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
const emptyEntry = (section) => {
  const common = { id: newId(), visible: true }
  if (section === 'skills') return { ...common, category: '', items: '' }
  if (section === 'experience') return { ...common, role: '', company: '', location: '', startDate: '', endDate: '', bullets: [''] }
  if (section === 'projects') return { ...common, name: '', techStack: '', link: '', startDate: '', endDate: '', bullets: [''] }
  if (section === 'education') return { ...common, institution: '', degree: '', location: '', startDate: '', endDate: '', details: '' }
  return { ...common, name: '', issuer: '', date: '' }
}

function createSampleResume() {
  return {
    id: newId(),
    title: 'Senior Software Engineer — Master',
    updatedAt: new Date().toISOString(),
    personal: {
      fullName: 'Aarav Mehta',
      roleTitle: 'Senior Full-Stack Software Engineer',
      email: 'aarav.mehta@devmail.io',
      phone: '+1 (415) 890-4312',
      location: 'San Francisco, CA',
      linkedin: 'linkedin.com/in/aaravmehta-dev',
      github: 'github.com/aaravmehta',
    },
    summary: 'Senior Full-Stack Software Engineer with 6+ years of experience building high-throughput React, TypeScript, and Node.js applications serving 2M+ monthly active users. Proven track record of reducing latency by up to 42%, modernizing legacy architectures, and mentoring engineering teams to ship accessible, well-tested products.',
    skills: [
      { ...emptyEntry('skills'), category: 'Languages', items: 'TypeScript, JavaScript, Python, SQL, HTML, CSS' },
      { ...emptyEntry('skills'), category: 'Frontend', items: 'React, Next.js, Redux, Tailwind CSS, Jest, Playwright' },
      { ...emptyEntry('skills'), category: 'Backend & Data', items: 'Node.js, Express, GraphQL, PostgreSQL, Redis, Kafka' },
      { ...emptyEntry('skills'), category: 'Cloud & DevOps', items: 'AWS, Docker, Kubernetes, CI/CD, GitHub Actions, Terraform' },
    ],
    experience: [
      {
        ...emptyEntry('experience'),
        company: 'CloudScale Analytics Inc.',
        role: 'Senior Frontend & Full-Stack Engineer',
        location: 'San Francisco, CA',
        startDate: 'Mar 2023',
        endDate: 'Present',
        bullets: [
          'Architected a modular React and TypeScript analytics workspace serving 450K+ daily users, cutting bundle size by 38%.',
          'Designed a GraphQL and Redis caching layer that reduced p95 API latency by 42%.',
          'Led automated testing migration across 14 repositories, raising critical-path coverage from 54% to 91%.',
        ],
      },
      {
        ...emptyEntry('experience'),
        company: 'FinBridge Payments',
        role: 'Software Engineer II',
        location: 'Austin, TX',
        startDate: 'Jul 2020',
        endDate: 'Feb 2023',
        bullets: [
          'Engineered a merchant onboarding portal that processed $120M+ in annual transaction volume.',
          'Refactored PostgreSQL queries, decreasing report generation time from 18 seconds to 2.1 seconds.',
        ],
      },
    ],
    projects: [
      {
        ...emptyEntry('projects'),
        name: 'PulseMetrics — Web Vitals Telemetry SDK',
        techStack: 'TypeScript, React, Node.js, PostgreSQL',
        link: 'github.com/aaravmehta/pulsemetrics',
        startDate: 'Jan 2024',
        endDate: 'Present',
        bullets: ['Developed a zero-dependency telemetry library with 40K+ monthly npm downloads.'],
      },
    ],
    education: [
      {
        ...emptyEntry('education'),
        institution: 'University of Texas at Austin',
        degree: 'Bachelor of Science in Computer Science',
        location: 'Austin, TX',
        startDate: 'Aug 2015',
        endDate: 'May 2019',
        details: 'GPA: 3.84/4.00',
      },
    ],
    certifications: [
      { ...emptyEntry('certifications'), name: 'AWS Certified Solutions Architect — Associate', issuer: 'Amazon Web Services', date: 'Oct 2023' },
    ],
    sectionOrder: [...SECTION_ORDER],
    sectionVisibility: Object.fromEntries(SECTION_ORDER.map((id) => [id, true])),
    settings: { ...DEFAULT_SETTINGS },
  }
}

function createBlankResume(title = 'Untitled Resume') {
  const sample = createSampleResume()
  return {
    ...sample,
    id: newId(),
    title,
    personal: { fullName: '', roleTitle: '', email: '', phone: '', location: '', linkedin: '', github: '' },
    summary: '',
    skills: [emptyEntry('skills')],
    experience: [],
    projects: [],
    education: [],
    certifications: [],
    updatedAt: new Date().toISOString(),
  }
}

function loadResumes() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null')
    if (Array.isArray(saved?.resumes) && saved.resumes.length) {
      return {
        resumes: saved.resumes,
        activeId: saved.activeId || saved.resumes[0].id,
      }
    }
  } catch {
    // Start with the sample if saved browser data is unavailable or invalid.
  }
  const sample = createSampleResume()
  return { resumes: [sample], activeId: sample.id }
}

function resumeReducer(state, action) {
  if (action.type === 'UNDO') {
    if (!state.past.length) return state
    return { past: state.past.slice(0, -1), present: state.past[state.past.length - 1], future: [state.present, ...state.future] }
  }
  if (action.type === 'REDO') {
    if (!state.future.length) return state
    return { past: [...state.past, state.present].slice(-50), present: state.future[0], future: state.future.slice(1) }
  }

  const present = state.present
  let next = present
  if (action.type === 'PATCH_ACTIVE') {
    next = {
      ...present,
      resumes: present.resumes.map((resume) =>
        resume.id === present.activeId
          ? { ...resume, ...action.patch, updatedAt: new Date().toISOString() }
          : resume,
      ),
    }
  } else if (action.type === 'CREATE') {
    next = { resumes: [action.resume, ...present.resumes], activeId: action.resume.id }
  } else if (action.type === 'SWITCH') {
    next = { ...present, activeId: action.id }
  } else if (action.type === 'DUPLICATE') {
    const source = present.resumes.find((item) => item.id === action.id)
    if (!source) return state
    const copy = { ...structuredClone(source), id: newId(), title: `${source.title} (Copy)`, updatedAt: new Date().toISOString() }
    next = { resumes: [copy, ...present.resumes], activeId: copy.id }
  } else if (action.type === 'RENAME') {
    next = { ...present, resumes: present.resumes.map((item) => item.id === action.id ? { ...item, title: action.title, updatedAt: new Date().toISOString() } : item) }
  } else if (action.type === 'DELETE') {
    if (present.resumes.length <= 1) return state
    const resumes = present.resumes.filter((item) => item.id !== action.id)
    next = { resumes, activeId: present.activeId === action.id ? resumes[0].id : present.activeId }
  } else if (action.type === 'IMPORT') {
    const resume = { ...createBlankResume(action.resume.title || 'Imported Resume'), ...action.resume, id: newId(), updatedAt: new Date().toISOString() }
    next = { resumes: [resume, ...present.resumes], activeId: resume.id }
  } else if (action.type === 'RESET_ACTIVE') {
    const sample = { ...createSampleResume(), id: present.activeId, title: 'Senior Software Engineer — Master' }
    next = { ...present, resumes: present.resumes.map((resume) => resume.id === present.activeId ? sample : resume) }
  } else {
    return state
  }
  return { past: [...state.past, present].slice(-50), present: next, future: [] }
}

function getVisibleText(resume) {
  const lines = []
  const p = resume.personal || {}
  if (p.fullName) lines.push(p.fullName.toUpperCase())
  if (p.roleTitle) lines.push(p.roleTitle)
  const contact = [p.location, p.phone, p.email, p.linkedin, p.github].filter(Boolean)
  if (contact.length) lines.push(contact.join(' | '))
  lines.push('')
  for (const section of resume.sectionOrder || SECTION_ORDER) {
    if (!resume.sectionVisibility?.[section]) continue
    const entries = resume[section]
    if (section === 'summary' && resume.summary?.trim()) {
      lines.push(SECTION_TITLES.summary.toUpperCase(), resume.summary.trim(), '')
    } else if (section === 'skills' && entries?.length) {
      const visible = entries.filter((entry) => entry.visible && (entry.category || entry.items))
      if (visible.length) {
        lines.push(SECTION_TITLES.skills.toUpperCase())
        visible.forEach((entry) => lines.push(`${entry.category ? `${entry.category}: ` : ''}${entry.items}`))
        lines.push('')
      }
    } else if (['experience', 'projects', 'education', 'certifications'].includes(section)) {
      const visible = (entries || []).filter((entry) => entry.visible)
      if (!visible.length) continue
      lines.push(SECTION_TITLES[section].toUpperCase())
      visible.forEach((entry) => {
        if (section === 'experience') {
          lines.push(`${entry.role} | ${entry.company} | ${entry.startDate} – ${entry.endDate}`)
        } else if (section === 'projects') {
          lines.push(`${entry.name}${entry.techStack ? ` | ${entry.techStack}` : ''}`)
          const dateRange = [entry.startDate, entry.endDate].filter(Boolean).join(' – ')
          const metadata = [dateRange, entry.link].filter(Boolean)
          if (metadata.length) lines.push(metadata.join(' | '))
        } else if (section === 'education') {
          lines.push(`${entry.institution} | ${entry.degree} | ${entry.startDate} – ${entry.endDate}`)
        } else {
          lines.push(`${entry.name}${entry.issuer ? ` — ${entry.issuer}` : ''}${entry.date ? ` (${entry.date})` : ''}`)
        }
        if (entry.location) lines.push(entry.location)
        if (entry.details) lines.push(entry.details)
        ;(entry.bullets || []).filter((bullet) => bullet.trim()).forEach((bullet) => lines.push(`- ${bullet.trim()}`))
      })
      lines.push('')
    }
  }
  return lines.join('\n').trim()
}

function extractKeywords(text) {
  const words = text.toLowerCase().match(/[a-z0-9]+(?:[./-][a-z0-9]+)*(?:[+#]+)?/g) || []
  return [...new Set(words.filter((word) => word.length > 1 && !KEYWORD_STOPWORDS.has(word)))]
}

function scoreResume(resume, jobDescription) {
  const p = resume.personal || {}
  const bullets = ['experience', 'projects'].flatMap((key) =>
    resume.sectionVisibility?.[key] ? (resume[key] || []).filter((item) => item.visible).flatMap((item) => item.bullets || []) : [],
  ).filter((bullet) => bullet.trim())
  const metricCount = bullets.filter((bullet) => /(\d+%|\$\d+|\d+\+|\b\d{2,}\b)/i.test(bullet)).length
  const verbCount = bullets.filter((bullet) => ACTION_VERBS.has((bullet.trim().split(/\s+/)[0] || '').toLowerCase().replace(/[^a-z]/g, ''))).length
  const summaryWords = (resume.summary || '').trim().split(/\s+/).filter(Boolean).length
  const skillCount = resume.sectionVisibility?.skills
    ? (resume.skills || []).filter((item) => item.visible).flatMap((item) => (item.items || '').split(/[,|]/)).filter((item) => item.trim()).length
    : 0
  const datedEntries = ['experience', 'projects', 'education'].flatMap((section) =>
    resume.sectionVisibility?.[section] ? (resume[section] || []).filter((entry) => entry.visible) : [],
  )
  const datePattern = /^((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}|\d{4}|Present)$/i
  const brokenDates = datedEntries.filter((entry) =>
    !entry.startDate?.trim() || !entry.endDate?.trim() ||
    !datePattern.test(entry.startDate.trim()) || !datePattern.test(entry.endDate.trim()),
  )
  const checks = [
    { label: 'Contact Info Complete', points: [p.fullName, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email || ''), (p.phone || '').replace(/\D/g, '').length >= 7, p.linkedin || p.github].filter(Boolean).length * 5, max: 20, detail: 'Name, valid email, phone, and LinkedIn/GitHub present in body.' },
    { label: 'Summary Length (2–4 lines)', points: summaryWords >= 25 && summaryWords <= 80 && resume.sectionVisibility.summary ? 15 : summaryWords ? 8 : 0, max: 15, detail: `${summaryWords} words — aim for 25–80 words.` },
    { label: 'Quantified Impact Metrics', points: bullets.length ? Math.round(metricCount / bullets.length * 25) : 0, max: 25, detail: `${metricCount}/${bullets.length} visible bullets include measurable impact.` },
    { label: 'Strong Action Verbs', points: bullets.length ? Math.round(verbCount / bullets.length * 20) : 0, max: 20, detail: `${verbCount}/${bullets.length} bullets start with a strong action verb.` },
    { label: 'Technical Skills Coverage', points: Math.min(10, skillCount), max: 10, detail: `${skillCount} categorized skills available for keyword matching.` },
    { label: 'Standard ATS Date Format', points: datedEntries.length ? Math.max(0, 10 - brokenDates.length * 4) : 0, max: 10, detail: brokenDates.length ? `${brokenDates.length} entry dates need MMM YYYY or Present format.` : 'Visible entries use standard date formats.' },
  ]
  const score = checks.reduce((sum, check) => sum + check.points, 0)
  const terms = extractKeywords(jobDescription).slice(0, 30)
  const resumeWords = new Set(extractKeywords(getVisibleText(resume)))
  const matched = terms.filter((term) => resumeWords.has(term))
  return { score, checks, matched, missing: terms.filter((term) => !matched.includes(term)), total: terms.length }
}

function App() {
  const [history, dispatch] = useReducer(resumeReducer, undefined, () => ({ past: [], present: loadResumes(), future: [] }))
  const [tab, setTab] = useState('content')
  const [jobDescription, setJobDescription] = useState('')
  const [zoom, setZoom] = useState('fit')
  const [plainTextMode, setPlainTextMode] = useState(false)
  const [mobilePane, setMobilePane] = useState('editor')
  const [expandedSections, setExpandedSections] = useState({ personal: true, summary: false, skills: false, experience: true, projects: false, education: false, certifications: false })
  const [expandedEntries, setExpandedEntries] = useState({})
  const [fitScale, setFitScale] = useState(0.85)
  const [toast, setToast] = useState('')
  const fileInput = useRef(null)
  const previewRef = useRef(null)
  const paperViewportRef = useRef(null)
  const dragSectionIndex = useRef(null)
  const dragEntryInfo = useRef(null)
  const { resumes, activeId } = history.present
  const activeResume = resumes.find((resume) => resume.id === activeId) || resumes[0]
  const settings = activeResume.settings || DEFAULT_SETTINGS
  const ats = useMemo(() => scoreResume({ ...activeResume, settings }, jobDescription), [activeResume, settings, jobDescription])
  const activeScale = zoom === '75' ? 0.75 : zoom === '100' ? 1 : fitScale

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history.present))
    } catch {
      console.error('Could not save resume data locally', error)
    }
  }, [history.present])

  useEffect(() => {
    const resize = () => {
      const viewport = paperViewportRef.current
      if (!viewport) return
      const styles = window.getComputedStyle(viewport)
      const availableWidth = viewport.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight)
      if (availableWidth > 0) setFitScale(Math.min(1, availableWidth / 794))
    }
    resize()
    const observer = new ResizeObserver(resize)
    if (previewRef.current) observer.observe(previewRef.current)
    if (paperViewportRef.current) observer.observe(paperViewportRef.current)
    return () => observer.disconnect()
  }, [plainTextMode])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const patchResume = (patch) => dispatch({ type: 'PATCH_ACTIVE', patch })
  const updateSettings = (patch) => patchResume({ settings: { ...settings, ...patch } })
  const updatePersonal = (field, value) => patchResume({ personal: { ...activeResume.personal, [field]: value } })
  const updateEntry = (section, id, updates) => patchResume({
    [section]: (activeResume[section] || []).map((entry) => entry.id === id ? { ...entry, ...updates } : entry),
  })
  const addEntry = (section) => {
    const entry = emptyEntry(section)
    setExpandedEntries((current) => ({ ...current, [entry.id]: true }))
    setExpandedSections((current) => ({ ...current, [section]: true }))
    patchResume({ [section]: [...(activeResume[section] || []), entry] })
  }
  const moveEntry = (section, index, delta) => {
    const list = [...(activeResume[section] || [])]
    const target = index + delta
    if (target < 0 || target >= list.length) return
    ;[list[index], list[target]] = [list[target], list[index]]
    patchResume({ [section]: list })
  }
  const toggleSection = (section) => setExpandedSections((current) => ({ ...current, [section]: !current[section] }))
  const toggleEntry = (id) => setExpandedEntries((current) => ({ ...current, [id]: !current[id] }))
  const dropSection = (toIndex) => {
    const fromIndex = dragSectionIndex.current
    dragSectionIndex.current = null
    if (fromIndex === null || fromIndex === toIndex) return
    const order = [...activeResume.sectionOrder]
    const [section] = order.splice(fromIndex, 1)
    order.splice(toIndex, 0, section)
    patchResume({ sectionOrder: order })
  }
  const dropEntry = (section, toIndex) => {
    const source = dragEntryInfo.current
    dragEntryInfo.current = null
    if (!source || source.section !== section || source.index === toIndex) return
    const entries = [...(activeResume[section] || [])]
    const [entry] = entries.splice(source.index, 1)
    entries.splice(toIndex, 0, entry)
    patchResume({ [section]: entries })
  }

  useEffect(() => {
    const keydown = (event) => {
      if (!(event.ctrlKey || event.metaKey)) return
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return
      if (event.key.toLowerCase() === 'z') {
        event.preventDefault()
        dispatch({ type: event.shiftKey ? 'REDO' : 'UNDO' })
      } else if (event.key.toLowerCase() === 'y') {
        event.preventDefault()
        dispatch({ type: 'REDO' })
      }
    }
    window.addEventListener('keydown', keydown)
    return () => window.removeEventListener('keydown', keydown)
  }, [])

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(activeResume, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${(activeResume.title || 'resume').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`
    anchor.click()
    URL.revokeObjectURL(url)
    setToast('Resume JSON exported')
  }

  const copyPlainText = async () => {
    try {
      await navigator.clipboard.writeText(getVisibleText(activeResume))
      setToast('Copied ATS plain text')
    } catch (error) {
      console.error('Could not copy ATS plain text', error)
      setToast('Clipboard access failed. Select and copy the text manually.')
    }
  }

  const importJson = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const imported = JSON.parse(await file.text())
      if (
        !imported ||
        typeof imported !== 'object' ||
        Array.isArray(imported) ||
        !imported.personal ||
        typeof imported.personal !== 'object' ||
        !Array.isArray(imported.sectionOrder)
      ) {
        throw new Error('Invalid resume format')
      }
      dispatch({ type: 'IMPORT', resume: imported })
      setToast('Resume imported')
    } catch {
      window.alert('Invalid resume JSON file. Please upload a valid exported resume.')
      setToast('Invalid resume JSON. Please upload a valid exported resume.')
    } finally {
      event.target.value = ''
    }
  }

  const resetActiveToSample = () => {
    if (!window.confirm('Replace your current resume with the sample template?')) return
    dispatch({ type: 'RESET_ACTIVE' })
    setToast('Active resume replaced with the sample template')
  }

  return (
    <div className="resume-builder">
      <header className="builder-topbar mobile-topbar no-print">
        <div className="builder-brand"><span>ATS</span><div><strong>ATSResume</strong></div></div>
        <div className="mobile-pane-switch">
          <button type="button" className={mobilePane === 'editor' ? 'selected' : ''} onClick={() => setMobilePane('editor')}>Editor</button>
          <button type="button" className={mobilePane === 'preview' ? 'selected' : ''} onClick={() => setMobilePane('preview')}>Preview ({ats.score}%)</button>
        </div>
      </header>
      <div className="builder-workspace">
        <nav className="builder-nav no-print" aria-label="Builder sections">
          <div className="nav-brand"><span>ATS</span></div>
          {[['content', 'Content', FileText], ['customize', 'Customize', SlidersHorizontal], ['ats', 'ATS Check', ShieldCheck], ['resumes', 'Resumes', FolderOpen]].map(([id, label, Icon]) => (
            <button type="button" key={id} className={tab === id ? 'selected' : ''} onClick={() => { setTab(id); setMobilePane('editor') }}>
              <Icon size={20} strokeWidth={1.8} />
              <span>{label}</span>{id === 'ats' && <span className="nav-score">{ats.score}%</span>}
            </button>
          ))}
          <button type="button" className="nav-sample" onClick={resetActiveToSample} title="Reset to sample resume">
            <RotateCcw size={17} /><span>Sample</span>
          </button>
        </nav>
        <section className={`builder-editor no-print ${mobilePane === 'editor' ? 'mobile-active' : ''}`}>
          {tab === 'content' && (
            <ContentPanel
              activeResume={activeResume}
              expandedSections={expandedSections}
              expandedEntries={expandedEntries}
              toggleSection={toggleSection}
              toggleEntry={toggleEntry}
              patchResume={patchResume}
              updatePersonal={updatePersonal}
              updateEntry={updateEntry}
              addEntry={addEntry}
              moveEntry={moveEntry}
              dropSection={dropSection}
              dropEntry={dropEntry}
              dragSectionIndex={dragSectionIndex}
              dragEntryInfo={dragEntryInfo}
            />
          )}
          {tab === 'customize' && <CustomizePanel settings={settings} updateSettings={updateSettings} />}
          {tab === 'ats' && <AtsCheckPanel ats={ats} jobDescription={jobDescription} setJobDescription={setJobDescription} />}
          {tab === 'resumes' && (
            <ResumesPanel
              resumes={resumes}
              activeId={activeId}
              dispatch={dispatch}
              createBlankResume={createBlankResume}
              createSampleResume={createSampleResume}
            />
          )}
        </section>
        <main className={`builder-preview-pane ${mobilePane === 'preview' ? 'mobile-active' : ''}`} ref={previewRef}>
          <div className="preview-toolbar no-print">
            <div className="preview-title-controls">
              <input aria-label="Resume title" className="resume-title-input" value={activeResume.title} onChange={(event) => patchResume({ title: event.target.value })} />
              <div className="undo-controls">
                <button type="button" title="Undo (Ctrl+Z)" onClick={() => dispatch({ type: 'UNDO' })} disabled={!history.past.length}><Undo2 size={17} /></button>
                <button type="button" title="Redo (Ctrl+Y)" onClick={() => dispatch({ type: 'REDO' })} disabled={!history.future.length}><Redo2 size={17} /></button>
              </div>
            </div>
            <div className="preview-tools">
              <div className="zoom-controls">{['75', '100', 'fit'].map((value) => <button type="button" key={value} className={zoom === value ? 'selected' : ''} disabled={plainTextMode} onClick={() => setZoom(value)}>{value === 'fit' ? 'Fit' : `${value}%`}</button>)}</div>
              <button type="button" className={plainTextMode ? 'selected' : ''} onClick={() => setPlainTextMode(!plainTextMode)}><FileCode2 size={14} />{plainTextMode ? 'Paper Preview' : 'ATS Plain Text'}</button>
              {plainTextMode && <button type="button" onClick={copyPlainText}><Copy size={14} />Copy</button>}
              <button type="button" className="icon-toolbar-button" onClick={exportJson} title="Export Resume JSON"><Download size={16} /></button>
              <button type="button" className="icon-toolbar-button" onClick={() => fileInput.current?.click()} title="Import Resume JSON"><Upload size={16} /></button>
              <input
                ref={fileInput}
                className="visually-hidden"
                type="file"
                accept="application/json,.json"
                aria-label="Import resume from JSON file"
                onChange={importJson}
              />
              <button type="button" className="primary-button print-button" onClick={() => window.print()}><Printer size={15} />Download ATS PDF</button>
            </div>
          </div>
          {plainTextMode ? <pre className="plain-text-preview">{getVisibleText(activeResume)}</pre> : <div className="paper-viewport" ref={paperViewportRef}>
            <article className="resume-paper" style={{
              '--paper-font': settings.fontFamily,
              '--paper-size': `${settings.fontSize}pt`,
              '--paper-line-height': settings.lineHeight,
              '--paper-margin': `${settings.margin}in`,
              '--paper-accent': settings.accent,
              textAlign: settings.alignment,
              transform: `scale(${activeScale})`,
            }}>
              <header className="paper-header">
                <h1>{activeResume.personal.fullName || 'Your Name'}</h1>
                <p className="paper-role">{activeResume.personal.roleTitle}</p>
                <p>{[activeResume.personal.location, activeResume.personal.phone, activeResume.personal.email, activeResume.personal.linkedin, activeResume.personal.github].filter(Boolean).join(' | ')}</p>
              </header>
              {activeResume.sectionOrder.map((section) => <ResumeSection key={section} section={section} resume={activeResume} headingStyle={settings.headingStyle} />)}
            </article>
          </div>}
        </main>
      </div>
      {toast && <div className="builder-toast no-print" role={toast.startsWith('Invalid resume JSON') ? 'alert' : 'status'}>{toast}</div>}
    </div>
  )
}

function ResumeSection({ section, resume, headingStyle }) {
  if (!resume.sectionVisibility?.[section]) return null
  if (section === 'summary') {
    return resume.summary?.trim() ? <section className="paper-section"><h2 className={headingStyle === 'bold' ? 'plain-heading' : ''}>{SECTION_TITLES.summary}</h2><p>{resume.summary}</p></section> : null
  }
  const entries = (Array.isArray(resume[section]) ? resume[section] : []).filter((entry) => entry.visible)
  if (!entries.length) return null
  return <section className="paper-section">
    <h2 className={headingStyle === 'bold' ? 'plain-heading' : ''}>{SECTION_TITLES[section]}</h2>
    {section === 'skills' && <ul className="paper-skills">{entries.map((entry) => <li key={entry.id}><strong>{entry.category}{entry.category ? ': ' : ''}</strong>{entry.items}</li>)}</ul>}
    {section === 'experience' && entries.map((entry) => <div className="paper-entry" key={entry.id}><div className="paper-entry-head"><strong>{entry.role}{entry.company ? ` — ${entry.company}` : ''}</strong><span>{[entry.startDate, entry.endDate].filter(Boolean).join(' – ')}</span></div>{entry.location && <p className="paper-sub">{entry.location}</p>}<ul>{(entry.bullets || []).filter((bullet) => bullet.trim()).map((bullet, index) => <li key={index}>{bullet}</li>)}</ul></div>)}
    {section === 'projects' && entries.map((entry) => <div className="paper-entry" key={entry.id}><div className="paper-entry-head"><strong>{entry.name}{entry.techStack ? ` | ${entry.techStack}` : ''}</strong><span>{[entry.startDate, entry.endDate].filter(Boolean).join(' – ')}</span></div>{entry.link && <p className="paper-sub">{entry.link}</p>}<ul>{(entry.bullets || []).filter((bullet) => bullet.trim()).map((bullet, index) => <li key={index}>{bullet}</li>)}</ul></div>)}
    {section === 'education' && entries.map((entry) => <div className="paper-entry" key={entry.id}><div className="paper-entry-head"><strong>{entry.institution}</strong><span>{[entry.startDate, entry.endDate].filter(Boolean).join(' – ')}</span></div><p className="paper-sub">{entry.degree}{entry.location ? ` · ${entry.location}` : ''}</p>{entry.details && <p>{entry.details}</p>}</div>)}
    {section === 'certifications' && <ul className="paper-skills">{entries.map((entry) => <li key={entry.id}><strong>{entry.name}</strong>{entry.issuer ? ` — ${entry.issuer}` : ''}{entry.date ? ` (${entry.date})` : ''}</li>)}</ul>}
  </section>
}

export default App
