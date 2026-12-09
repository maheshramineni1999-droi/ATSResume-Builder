# FlowATS Resume Builder

A browser-based resume builder built with React and Vite. It provides a resume editor, live preview, ATS readiness checks, design controls, and local resume management.

Resume data is saved in browser Local Storage. Resume content and job descriptions are processed in the browser and are not sent to an external service.

## Features

- Edit personal details, summary, skills, work experience, projects, education, and certifications.
- Add, reorder, expand, collapse, and hide resume sections and entries.
- Keep multiple resume versions; create, rename, duplicate, switch, and delete them.
- Check ATS readiness and compare resume text against a job description.
- Customize ATS-oriented font, spacing, alignment, heading style, and accent color.
- Undo and redo edits.
- Preview a paper layout or ATS plain text.
- Import and export resume JSON, copy plain text, and print or save as PDF.
- Save resume data locally in the browser.

## Getting Started

```sh
npm install
npm run dev
```

Other useful commands:

```sh
npm run build
npm run lint
```

## Application Startup

The browser entry point is `src/main.jsx`. It imports global styles and mounts `App` into the HTML element with the ID `root`.

```text
index.html (#root)
       |
       v
src/main.jsx
       |
       v
src/App.jsx
       |
       +--> Editor panels
       +--> Resume preview
       +--> ATS score
```

React's `StrictMode` is enabled in development to help reveal common problems.

## Step-by-Step: What Happens When the App Runs

1. **React starts.** `main.jsx` renders `App`.
2. **Saved resumes are loaded.** `App` initializes its reducer using `loadResumes()`, which reads the saved value from Local Storage using `STORAGE_KEY`.
3. **A starter resume is selected if needed.** If there is no usable saved data, the app creates a sample resume.
4. **The active resume is found.** `activeId` identifies which resume is currently selected.
5. **The app renders its navigation and panels.** The selected tab determines which editor panel is shown.
6. **The user interacts with a panel.** For example, the user types a name in Content or changes a font in Customize.
7. **The panel calls a callback from `App`.** The panel does not own the main resume document; it asks the parent to update it.
8. **`App` dispatches an action.** The reducer applies the change to the active resume or resume collection.
9. **React renders the updated state.** The preview and ATS check reflect the new resume data.
10. **The updated state is persisted.** An effect writes the current resume collection to Local Storage.

## Application Flow Chart

```mermaid
flowchart TD
    A[Browser loads index.html] --> B[src/main.jsx mounts App]
    B --> C[App initializes resume history]
    C --> D{Saved resumes available?}
    D -->|Yes| E[Load resumes from Local Storage]
    D -->|No| F[Create sample resume]
    E --> G[Find active resume by activeId]
    F --> G
    G --> H{Selected tab}
    H -->|Content| I[ContentPanel]
    H -->|Customize| J[CustomizePanel]
    H -->|ATS Check| K[AtsCheckPanel]
    H -->|Resumes| L[ResumesPanel]
    I --> M[User changes resume content]
    J --> N[User changes design settings]
    L --> O[User creates, selects, or manages a resume]
    K --> P[User enters job description]
    M --> Q[Callback or dispatch action]
    N --> Q
    O --> Q
    P --> R[Recalculate ATS results]
    Q --> S[resumeReducer updates history.present]
    S --> T[Update active resume]
    T --> U[Render live preview]
    T --> V[Save to Local Storage]
    T --> R
```

## How Data Flows Between Components

The main data flow follows React's one-way data flow:

```text
App owns state
    |
    | passes data and callbacks as props
    v
Panel displays data
    |
    | user event calls a callback
    v
App dispatches an action
    |
    v
resumeReducer returns updated state
    |
    +--> preview re-renders
    +--> ATS result re-calculates
    +--> Local Storage is updated
```

For example, when a user changes a personal detail:

1. `ContentPanel` renders a `Field` using the active resume's current value.
2. The user types into the field.
3. `Field` calls its `onChange` callback with the new value.
4. `ContentPanel` calls the `updatePersonal` callback supplied by `App`.
5. `updatePersonal` dispatches a `PATCH_ACTIVE` action.
6. `resumeReducer` updates the active resume in `history.present`.
7. React renders the editor and preview using the new data.
8. The persistence effect writes `history.present` to Local Storage.

```mermaid
sequenceDiagram
    actor User
    participant Field
    participant ContentPanel
    participant App
    participant Reducer as resumeReducer
    participant Preview
    participant Storage as Local Storage

    User->>Field: Types a new value
    Field->>ContentPanel: Calls onChange(value)
    ContentPanel->>App: Calls updatePersonal(field, value)
    App->>Reducer: dispatch(PATCH_ACTIVE)
    Reducer-->>App: Updated history.present
    App-->>Preview: Renders updated activeResume
    App->>Storage: Saves updated resume data
```

## Main Components

### `App`

File: `src/App.jsx`

`App` is the main coordinator and owns the shared application state. It:

- Loads and saves resumes.
- Tracks the active resume and selected tab.
- Dispatches resume actions through `resumeReducer`.
- Provides callbacks for editing personal details, entries, settings, and resume versions.
- Calculates ATS results with `scoreResume()`.
- Manages preview zoom, plain-text mode, mobile pane selection, and toast messages.
- Handles import/export, print, undo/redo, and drag-and-drop ordering.
- Renders the live resume preview and its `ResumeSection` renderer.

### `ContentPanel`

File: `src/ContentPanel.jsx`

Renders the resume content editor. It includes personal details and the editable sections for summary, skills, experience, projects, education, and certifications. It also provides section and entry ordering, visibility, and expand/collapse controls.

### `CustomizePanel`

File: `src/CustomizePanel.jsx`

Displays design controls for the active resume, including font family, font size, line height, page margin, header alignment, section heading style, and accent color. It calls `updateSettings` supplied by `App`.

### `AtsCheckPanel`

File: `src/AtsCheckPanel.jsx`

Displays the calculated readiness score, individual checks, and job-description keyword matches. The score calculation itself is in `scoreResume()` in `App.jsx`; this component presents its result and lets the user edit the job description.

### `ResumesPanel`

File: `src/ResumesPanel.jsx`

Displays the resume list and actions to create, select, rename, duplicate, or delete resumes. `ResumeListItem`, in the same file, displays one resume and manages the local rename form state for that item.

### `ResumeSection`

Defined in `src/App.jsx`.

Renders one section of the paper preview. Its output depends on the section type, such as a paragraph for summary, a list for skills, or dated entries for work experience.

### `Field`, `BulletEditor`, and `RangeControl`

File: `src/BuilderFields.jsx`

Reusable controls shared by panels:

- `Field`: renders a text input or textarea.
- `BulletEditor`: edits, adds, and removes impact bullets.
- `RangeControl`: renders a labeled range slider.

### Constants

File: `src/BuilderConstants.js`

Contains shared values such as the default design settings and display titles for resume sections.

## Main State and Resume Data

`App` uses `useReducer` for resume history and `useState` for view and editing controls.

The reducer history has this shape:

```js
{
  past: [],
  present: {
    resumes: [],
    activeId: '...'
  },
  future: []
}
```

- `past` contains earlier states used by Undo.
- `present` contains the current resume collection and active ID.
- `future` contains states used by Redo.

An individual resume has this general shape:

```js
{
  id: '...',
  title: 'Resume title',
  updatedAt: '...',
  personal: {
    fullName: '',
    roleTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: ''
  },
  summary: '',
  skills: [],
  experience: [],
  projects: [],
  education: [],
  certifications: [],
  sectionOrder: [],
  sectionVisibility: {},
  settings: {}
}
```

Each list entry has an `id` and `visible` flag, plus section-specific data. For example, a work experience entry contains role, company, location, dates, and bullet points.

## Important Actions

Components and handlers dispatch actions to `resumeReducer`:

| Action | Purpose |
|---|---|
| `PATCH_ACTIVE` | Apply a partial update to the active resume |
| `UNDO` | Restore a previous history state |
| `REDO` | Reapply a reverted history state |
| `CREATE` | Add a new resume |
| `SWITCH` | Select a different resume |
| `RENAME` | Rename a resume |
| `DUPLICATE` | Copy a resume |
| `DELETE` | Remove a resume |
| `IMPORT` | Add an imported resume |
| `RESET_ACTIVE` | Reset the active resume to the sample |

`patchResume()` is a convenience function in `App` that dispatches `PATCH_ACTIVE`. Functions such as `updatePersonal()`, `updateEntry()`, and `updateSettings()` build the appropriate patch and use it.

## ATS Check and Keyword Matching

`scoreResume()` in `src/App.jsx` checks the current resume. Its result has this shape:

```js
{
  score: 0,
  checks: [],
  matched: [],
  missing: [],
  total: 0
}
```

The checks cover contact information, summary length, measurable impact, action verbs, skills coverage, and date formats. Job-description terms are compared with the visible resume text to calculate matched and missing terms.

`useMemo()` recalculates the ATS result when the active resume, its settings, or the job description changes.

## Persistence, Import, and Export

### Local Storage

`App` saves `history.present` in the browser under the `STORAGE_KEY` value `flowats_resume_builder_v1`. Saving is handled by a React effect, so it runs when the current state changes.

### JSON

- Export serializes the active resume as JSON and downloads it.
- Import reads a JSON file, checks for essential resume fields, and dispatches an `IMPORT` action.

### Preview and printing

- The paper preview renders the active resume and applies its design settings.
- Plain-text mode uses `getVisibleText()` to create ATS-friendly text.
- The browser's print dialog is opened with `window.print()`. From there the user can print or save as PDF.

## Project File Guide

| File | Responsibility |
|---|---|
| `src/main.jsx` | Mounts the React application |
| `src/App.jsx` | Application state, reducer interactions, scoring, preview, and top-level layout |
| `src/ContentPanel.jsx` | Resume content editor |
| `src/CustomizePanel.jsx` | Resume design controls |
| `src/AtsCheckPanel.jsx` | ATS results and job-description input |
| `src/ResumesPanel.jsx` | Resume collection management |
| `src/BuilderFields.jsx` | Shared input, bullet editor, and range controls |
| `src/BuilderConstants.js` | Shared section titles and default design settings |
| `src/databinding.css` | Main builder and preview styling |
| `src/index.css` | Global styles |

`src/DataBinding.jsx`, `src/ResumeForm.jsx`, `src/ResumePreview.jsx`, `src/ResumeFormSections.jsx`, `src/form/`, and `src/preview/` contain a separate resume-builder implementation from the earlier version. The current app entry point imports `App` from `src/App.jsx`; `main.jsx` does not mount `DataBinding`.

## Suggested Learning Order

1. Read `src/main.jsx` to see how React starts.
2. Read `src/App.jsx` to understand state, reducer actions, persistence, ATS scoring, and the preview.
3. Read `src/BuilderConstants.js` for shared defaults and section names.
4. Read `src/BuilderFields.jsx` to understand reusable form controls.
5. Read `src/ContentPanel.jsx` to follow editing callbacks and section rendering.
6. Read `src/CustomizePanel.jsx` to follow design settings.
7. Read `src/AtsCheckPanel.jsx` to see how ATS results are presented.
8. Read `src/ResumesPanel.jsx` to understand resume management.
9. Return to `src/App.jsx` and trace how each panel receives data and callbacks.

The key pattern to remember is:

```text
User input
  -> Child component callback
  -> App handler
  -> dispatch(action)
  -> resumeReducer
  -> updated history.present
  -> preview and ATS results update
  -> Local Storage saves the result
```
