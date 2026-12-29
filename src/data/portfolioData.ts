export type ProjectCategory = 'all' | 'python' | 'java-react' | 'javascript';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
  repoHint: string;
  folderStructure: string[];
  architectureNote: string;
  roleSummary: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: {
    name: string;
    context: string;
  }[];
}

export const DEVELOPER = {
  name: 'Dhivya Murugesan',
  role: 'Full-Stack Software Developer',
  email: 'dhivyamurugesan66@gmail.com',
  headline: 'Building practical web systems from resume screening to community platforms.',
  lead: 'I design and build full-stack web applications using Python, Java, React, and JavaScript—turning real-world workflows into structured, reliable software.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'recruitiq-v2',
    title: 'RecruitIQ v2',
    category: 'python',
    categoryLabel: 'Document Automation · Flask',
    shortDescription: 'A mini project built around resumes and applicant screening.',
    overview:
      'RecruitIQ v2 streamlines early-stage hiring by extracting text from uploaded resumes—including both standard PDFs and image-based scanned documents—and organizing applicant screening data inside a lightweight SQLite database served through Flask.',
    highlights: [
      'Direct PDF text extraction using pypdf for digital resumes',
      'Optical Character Recognition (OCR) fallback powered by pytesseract for scanned files',
      'Lightweight applicant record persistence and screening queries using SQLite',
      'Interactive applicant review interface built with HTML, CSS, and JavaScript',
    ],
    stack: ['Flask', 'SQLite', 'pypdf', 'pytesseract', 'HTML', 'CSS', 'JavaScript'],
    featured: true,
    repoHint: 'RecruitIQ v2 source code & OCR screening pipeline',
    folderStructure: [
      'app.py                  Flask routes and screening controller',
      'parser/pdf_reader.py    pypdf text extraction & pytesseract OCR',
      'database/schema.sql     SQLite tables for applicants and screenings',
      'templates/              HTML views for upload and review',
      'static/                 CSS layout styles and JavaScript interactions',
    ],
    architectureNote:
      'Uploaded resumes are first inspected for embedded text with pypdf; if text extraction yields empty output, pytesseract runs OCR on rendered pages before storing normalized fields in SQLite.',
    roleSummary: 'End-to-end mini project covering backend routing, parsing pipeline, storage, and frontend UI.',
  },
  {
    id: 'helphands',
    title: 'HelpHands',
    category: 'java-react',
    categoryLabel: 'Full-Stack Platform · React & Spring Boot',
    shortDescription: 'A community volunteering platform with dashboards for volunteers, help seekers and admins.',
    overview:
      'HelpHands connects local communities through dedicated workspaces tailored to each participant. Volunteers discover opportunities, help seekers submit and track requests, and administrators oversee coordination across the platform.',
    highlights: [
      'Three role-specific dashboards for volunteers, help seekers, and admins',
      'Responsive component-driven frontend built with React',
      'Structured REST API backend developed in Spring Boot',
      'Flexible relational database support using SQLite or MySQL',
    ],
    stack: ['React', 'Spring Boot', 'SQLite', 'MySQL'],
    repoHint: 'HelpHands frontend and Spring Boot API codebase',
    folderStructure: [
      'frontend/src/dashboards/  Volunteer, Help Seeker & Admin React views',
      'backend/controller/       Spring Boot REST endpoints per role',
      'backend/service/          Request matching and moderation workflows',
      'backend/repository/       JPA / SQL persistence for SQLite or MySQL',
    ],
    architectureNote:
      'Separating the React client from the Spring Boot service layer keeps each dashboard modular while allowing relational persistence to switch smoothly between SQLite for local setups and MySQL for larger deployments.',
    roleSummary: 'Full-stack architecture across React role dashboards, Spring Boot APIs, and relational schemas.',
  },
  {
    id: 'pawconnect',
    title: 'PawConnect',
    category: 'javascript',
    categoryLabel: 'Web Application · JavaScript',
    shortDescription: 'A pet adoption platform.',
    overview:
      'PawConnect is a clean web platform designed to make discovering adoptable pets straightforward and welcoming, using client-side JavaScript to power browsing and adoption interactions.',
    highlights: [
      'Approachable pet discovery layout focused on clear visual profiles',
      'Interactive client-side browsing flows implemented with JavaScript',
      'Direct path for prospective adopters to explore animal details',
    ],
    stack: ['JavaScript'],
    repoHint: 'PawConnect JavaScript pet adoption web app',
    folderStructure: [
      'index.html       Primary adoption discovery page',
      'scripts/         JavaScript listing interactions and UI logic',
      'styles/          Clean responsive layout styling',
    ],
    architectureNote:
      'Built directly with core JavaScript for fast page loads and straightforward maintainability without heavy framework overhead.',
    roleSummary: 'Frontend interactive development focused on clean pet adoption browsing.',
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'python', label: 'Python & Flask' },
  { id: 'java-react', label: 'React & Spring Boot' },
  { id: 'javascript', label: 'JavaScript' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frameworks',
    title: 'Frameworks & Web',
    description: 'Server frameworks and frontend libraries used to structure full-stack applications.',
    items: [
      { name: 'Flask', context: 'Python web backend & routing' },
      { name: 'React', context: 'Role-based UI dashboards' },
      { name: 'Spring Boot', context: 'Java REST backend architecture' },
    ],
  },
  {
    id: 'languages',
    title: 'Web & Core Technologies',
    description: 'Core languages for interactive interfaces, document processing, and styling.',
    items: [
      { name: 'JavaScript', context: 'Client-side interactivity & logic' },
      { name: 'HTML', context: 'Semantic document markup' },
      { name: 'CSS', context: 'Responsive layout & styling' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational engines chosen for lightweight prototypes and multi-role platforms.',
    items: [
      { name: 'SQLite', context: 'Embedded relational storage' },
      { name: 'MySQL', context: 'Structured multi-user persistence' },
    ],
  },
  {
    id: 'parsing',
    title: 'Document Parsing & OCR',
    description: 'Specialized Python libraries applied in automated resume extraction workflows.',
    items: [
      { name: 'pypdf', context: 'Structured PDF text extraction' },
      { name: 'pytesseract', context: 'OCR for scanned resume images' },
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    number: '01.',
    title: 'Map the Real Workflow',
    description:
      'Every project starts by identifying who uses it—whether a recruiter screening resumes, a volunteer coordinating aid, or a family adopting a pet.',
  },
  {
    number: '02.',
    title: 'Pair the Right Backend & Storage',
    description:
      'Selecting pragmatic stacks like Flask with SQLite for focused automation tools, or Spring Boot with MySQL/SQLite for multi-role platforms.',
  },
  {
    number: '03.',
    title: 'Build Clear, Usable Interfaces',
    description:
      'Structuring React dashboards and lightweight JavaScript frontends so every screen stays readable, fast, and easy to navigate.',
  },
];

export const SUMMARY_METRICS = [
  { value: '03', label: 'Featured Projects' },
  { value: '10', label: 'Core Technologies Listed' },
  { value: '03', label: 'HelpHands Role Dashboards' },
  { value: 'PDF + OCR', label: 'Resume Screening Pipeline' },
];
