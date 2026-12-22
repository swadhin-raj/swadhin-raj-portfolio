import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'ai-student-performance-predictor',
    number: '01',
    title: 'AI Student Performance Predictor',
    subtitle: 'EduPredict AI — Academic Readiness & Risk Support System',
    category: 'Artificial Intelligence / Machine Learning',
    description:
      'An intelligent system designed to predict and analyse student academic performance using machine learning.',
    liveUrl: 'https://rajswadhin4-source.github.io/ai-student/',
    repoUrl: 'https://github.com/rajswadhin4-source/ai-student',
    verifiedStack: ['HTML', 'CSS', 'JavaScript', 'Chart.js'],
    conceptualStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    previewType: 'edupredict',
    keyHighlights: [
      '3-step guided assessment across academic marks, study behavior, and learning context',
      'Automated readiness classification (Excellent, Good, Average, Needs Improvement) & risk flagging',
      'Interactive radar and bar factor analytics powered by Chart.js with actionable recommendations',
    ],
    caseStudy: {
      problemStatement:
        'Students and educators often recognize academic risk only after final examination results are released. Early intervention requires a simple way to synthesize prior scores, attendance, study consistency, and learning context into an understandable academic readiness picture.',
      objectives: [
        'Predict overall student academic readiness from multi-factor academic and behavioral inputs.',
        'Classify academic risk tiers early so targeted study adjustments can be suggested proactively.',
        'Visualize key performance drivers transparently for both students and educators.',
        'Deliver a lightweight, accessible web experience that works cleanly in any modern browser.',
      ],
      methodology: [
        {
          step: '01',
          title: 'Student Data Capture',
          detail:
            'Collect structured indicators spanning previous marks, internal assessment, assignments, GPA, attendance, weekly study hours, and learning environment.',
        },
        {
          step: '02',
          title: 'Preprocessing & Normalization',
          detail:
            'Standardize multi-scale signals (percentages, 4.0 GPA scale, study hours, and categorical context factors) into comparable feature ranges.',
        },
        {
          step: '03',
          title: 'Feature Signal Selection',
          detail:
            'Weight core academic history alongside behavioral consistency and classroom engagement signals.',
        },
        {
          step: '04',
          title: 'Modeling & Scoring Engine',
          detail:
            'Compute performance score estimates and map outcomes to clear performance bands and risk categories.',
        },
        {
          step: '05',
          title: 'Visual Diagnostics',
          detail:
            'Plot multi-axis readiness profiles (radar chart) and factor breakdowns (bar chart) using Chart.js.',
        },
        {
          step: '06',
          title: 'Actionable Recommendations',
          detail:
            'Surface targeted next-step guidance prioritized around the student’s weakest behavioral or academic indicators.',
        },
      ],
      modelOrArchitecture: {
        heading: 'Model Development & Scoring Architecture',
        description:
          'The project defines a 6-stage machine learning workflow centered around Python, Scikit-learn, Pandas, and NumPy while deploying an immediate interactive client-side experience on GitHub Pages.',
        points: [
          'Input schema organizes ten academic, study-behavior, and learning-context variables into a 3-stage interactive flow.',
          'Client-side scoring prototype computes weighted academic readiness immediately in the browser without backend latency.',
          'Output logic determines both a performance tier and a three-level risk signal (Low, Medium, or High Risk).',
          'ML pipeline documentation inside the application outlines the transition path toward backend Scikit-learn model serving.',
        ],
      },
      implementation: {
        heading: 'Implementation Highlights',
        description:
          'Deployed as a responsive, single-page static web application hosted on GitHub Pages with clean multi-step UX and printable diagnostic reports.',
        highlights: [
          'Multi-step slider and selector interface with live value feedback and step progress bar.',
          'Real-time Chart.js radar readiness overview and factor contribution bar visualization.',
          'Print-optimized layout styling for exporting student prediction summaries.',
        ],
      },
      resultsAndLimitations: {
        observations: [
          'Live interactive prototype operates reliably across desktop and mobile browsers via GitHub Pages.',
          'Provides immediate factor visualization and tailored study focus recommendations based on input profiles.',
        ],
        limitations: [
          'The currently deployed GitHub Pages build executes a deterministic weighted scoring calculation in client-side JavaScript rather than calling a live trained Python/Scikit-learn inference endpoint.',
          'No empirical dataset accuracy benchmarks or external institutional validation metrics are claimed at this stage.',
        ],
      },
    },
  },
  {
    id: 'visionx-sih-home-tuition',
    number: '02',
    title: 'VisionX – SIH Home Tuition Platform',
    subtitle: 'Connecting Students (Classes 4–8), Tutors & Parents',
    category: 'Education Technology / SIH Hackathon',
    description:
      'A home-tuition platform designed to connect students, tutors and parents, focusing on students from Classes 4 to 8.',
    coreConcept: 'Make home tuition more accessible through a user-friendly digital platform.',
    liveUrl: null, // DEV PLACEHOLDER: Add live deployment URL when verified
    repoUrl: null, // DEV PLACEHOLDER: Add verified GitHub repository URL when available
    verifiedStack: [], // DEV PLACEHOLDER: Add verified tech stack once confirmed
    stackPendingVerification: true,
    previewType: 'visionx',
    keyHighlights: [
      'Purpose-built around middle-school learning needs for students in Classes 4 to 8',
      'Unified workflow bridging student learning support, tutor matching, and parent visibility',
      'Designed as a Smart India Hackathon (SIH) education-accessibility concept',
    ],
    visionXRoles: [
      {
        role: 'Student (Classes 4–8)',
        headline: 'Guided Learning Discovery & Structured Support',
        summary:
          'Helps middle-school learners receive personalized home-tuition support tailored to foundational subjects in Classes 4 to 8.',
        capabilities: [
          'Subject-focused tutoring requests aligned with Classes 4–8 curriculum needs',
          'Clear schedule and session readiness view for consistent study habits',
          'Structured learning support designed for approachable, distraction-free navigation',
        ],
      },
      {
        role: 'Tutor',
        headline: 'Targeted Matching & Session Coordination',
        summary:
          'Enables tutors to connect with nearby or suitable learners across specific middle-school grades and subjects.',
        capabilities: [
          'Profile representation highlighting subject focus and class-level specialization',
          'Clear matching workflow with families seeking Classes 4–8 home tuition',
          'Organized session coordination and learning-progress updates',
        ],
      },
      {
        role: 'Parent',
        headline: 'Transparent Oversight & Accessibility',
        summary:
          'Gives parents a direct, dependable way to discover suitable home tutors and stay informed about their child’s learning routine.',
        capabilities: [
          'Accessible discovery of home tuition options without fragmented word-of-mouth search',
          'Visibility into tutor alignment for Classes 4–8 subject needs',
          'Ongoing feedback loop connecting parent expectations with tutor sessions',
        ],
      },
    ],
    visionXWorkflow: [
      {
        stage: '01',
        title: 'Requirement Setup',
        detail: 'Parent/student specifies class level (4–8), target subjects, and learning preferences.',
      },
      {
        stage: '02',
        title: 'Tutor Discovery',
        detail: 'Platform surfaces aligned home tutors based on class focus and subject compatibility.',
      },
      {
        stage: '03',
        title: 'Tri-Party Connection',
        detail: 'Parent, student, and tutor align on expectations and tutoring structure.',
      },
      {
        stage: '04',
        title: 'Guided Sessions',
        detail: 'Personalized home-tuition sessions support foundational academic growth.',
      },
      {
        stage: '05',
        title: 'Progress Feedback',
        detail: 'Structured updates keep parents informed on consistency and focus areas.',
      },
    ],
    caseStudy: {
      problemStatement:
        'Finding reliable, well-matched home tuition for students in foundational school grades (Classes 4 to 8) often depends on informal networks, leaving parents without transparent discovery tools and tutors without structured ways to reach families.',
      objectives: [
        'Make quality home tuition more accessible through a user-friendly digital platform.',
        'Focus specifically on the foundational learning years of Classes 4 to 8.',
        'Create clear, balanced experiences for all three stakeholders: students, tutors, and parents.',
        'Establish a straightforward discovery-to-feedback workflow suited for everyday usability.',
      ],
      methodology: [
        {
          step: '01',
          title: 'Stakeholder Mapping',
          detail:
            'Identified distinct friction points across Classes 4–8 students, independent tutors, and decision-making parents.',
        },
        {
          step: '02',
          title: 'Accessibility-First UX',
          detail:
            'Designed clear flows prioritizing parent comprehension and low-friction onboarding.',
        },
        {
          step: '03',
          title: 'Tri-Role Architecture',
          detail:
            'Structured dedicated views and interactions for student learning, tutor coordination, and parent oversight.',
        },
        {
          step: '04',
          title: 'SIH Problem Alignment',
          detail:
            'Framed the concept within Smart India Hackathon education accessibility goals.',
        },
      ],
      modelOrArchitecture: {
        heading: 'Platform Ecosystem & Tri-Role Design',
        description:
          'VisionX organizes home tuition around three synchronized perspectives so neither learning guidance nor parent trust is overlooked.',
        points: [
          'Student layer emphasizes approachable support across Classes 4–8 foundational subjects.',
          'Tutor layer streamlines subject-level matching and consistent session coordination.',
          'Parent layer anchors trust through transparent discovery and learning visibility.',
          'Implementation stack remains configurable in project metadata until formally verified.',
        ],
      },
      implementation: {
        heading: 'Interactive Platform Showcase',
        description:
          'The portfolio showcase models the tri-role interaction experience and 5-stage operational workflow without assuming unverified deployment metrics.',
        highlights: [
          'Interactive role switcher exploring Student, Tutor, and Parent workflows.',
          'Step-by-step platform lifecycle mapping from requirement intake to progress updates.',
          'Technology stack tags deliberately omitted until verified implementation details are added.',
        ],
      },
      resultsAndLimitations: {
        observations: [
          'Clearly articulates a three-sided EdTech coordination model tailored to Classes 4–8 home tuition.',
          'Developed as an SIH Hackathon concept prioritizing accessible user experience.',
        ],
        limitations: [
          'Public launch metrics, active user statistics, verified technology stack badges, and competition rankings are intentionally not claimed.',
          'Repository and live deployment links will be linked once verified and published.',
        ],
      },
    },
  },
];
