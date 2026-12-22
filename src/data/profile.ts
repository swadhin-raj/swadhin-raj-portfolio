import type { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Swadhin Raj',
  monogram: 'SR',
  title: 'AI/ML Engineer',
  tagline: 'Building Intelligent Systems. Securing Digital Experiences.',
  introduction:
    "I'm an AI/ML Engineer and Computer Science undergraduate passionate about building intelligent systems, exploring Generative AI, and developing secure, scalable technology solutions.",
  location: 'Bihar, India',
  academicInstitution: 'Government Engineering College, Jamui',
  degree: 'B.Tech in Computer Science and Engineering – AI & ML',
  currentSemester: '4th Semester',
  academicPeriod: '2024–2028',
  currentCgpa: '7.78',
  githubUrl: 'https://github.com/rajswadhin4-source',
  githubHandle: 'rajswadhin4-source',

  // =========================================================================
  // DEVELOPMENT PLACEHOLDERS — Keep null until verified by Swadhin Raj.
  // Corresponding public UI buttons/cards remain hidden while null.
  // =========================================================================
  linkedinUrl: null,
  email: null,
  resumeUrl: null,
  portraitUrl: null,

  editorialBio: [
    'I am currently pursuing a B.Tech in Computer Science and Engineering (AI & ML) at Government Engineering College, Jamui, where I am in my 4th semester (2024–2028 academic cohort).',
    'My technical journey brings together two closely connected pillars: developing intelligent, data-driven machine learning and Generative AI workflows, and understanding the networking and cybersecurity principles needed to keep modern digital systems resilient.',
    'Alongside my academic foundation and a 2-week Generative AI internship at NIELIT Patna, I actively design and build applied projects—ranging from student academic performance prediction tools to collaborative education platforms—aimed at solving practical, real-world problems.',
  ],

  aboutPillars: [
    {
      id: 'ai-ml',
      label: 'FOCUS 01',
      title: 'Artificial Intelligence & ML',
      description:
        'Exploring supervised learning, deep neural architectures, and scikit-learn / PyTorch workflows to turn structured academic and domain signals into interpretable predictions.',
      accent: 'cyan',
    },
    {
      id: 'genai',
      label: 'FOCUS 02',
      title: 'Generative AI Systems',
      description:
        'Investigating generative models, prompt orchestration, and applied Gen AI system design informed by hands-on internship exposure at NIELIT Patna.',
      accent: 'violet',
    },
    {
      id: 'security',
      label: 'FOCUS 03',
      title: 'Cybersecurity & Networking',
      description:
        'Building foundational depth across computer networking, network security, and Security Operations Center (SOC) concepts so intelligent systems remain dependable by design.',
      accent: 'emerald',
    },
    {
      id: 'engineering',
      label: 'FOCUS 04',
      title: 'Web & Cloud Engineering',
      description:
        'Delivering clean interactive web interfaces with React, Node.js, Git/GitHub, and cloud fundamentals across AWS, Google Cloud, and Docker.',
      accent: 'blue',
    },
  ],
};
