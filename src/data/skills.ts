import type { SkillCategory, SkillItem } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  'All',
  'Programming',
  'AI & Machine Learning',
  'Cybersecurity & Networking',
  'Web Development & Cloud',
];

export const skillsData: SkillItem[] = [
  // PROGRAMMING
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    summary: 'Core language for machine learning modeling, data workflows, and AI prototyping.',
    iconName: 'terminal',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    summary: 'Object-oriented programming, core computer science structures, and system logic.',
    iconName: 'code',
  },
  {
    id: 'c',
    name: 'C',
    category: 'Programming',
    summary: 'Procedural programming, memory concepts, and algorithmic fundamentals.',
    iconName: 'cpu',
  },

  // AI & MACHINE LEARNING
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'AI & Machine Learning',
    summary: 'Feature preparation, predictive modeling, and decision-support pipelines.',
    iconName: 'brain',
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning',
    category: 'AI & Machine Learning',
    summary: 'Neural network architectures, representation learning, and training fundamentals.',
    iconName: 'layers',
  },
  {
    id: 'generative-ai',
    name: 'Generative AI',
    category: 'AI & Machine Learning',
    summary: 'Foundation models, generative workflows, and NIELIT Patna internship domain.',
    iconName: 'sparkles',
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    category: 'AI & Machine Learning',
    summary: 'Tensor computation and neural network experimentation in Python.',
    iconName: 'cpu',
  },
  {
    id: 'scikit-learn',
    name: 'Scikit-learn',
    category: 'AI & Machine Learning',
    summary: 'Classical ML algorithms, preprocessing utilities, and evaluation metrics.',
    iconName: 'brain',
  },

  // CYBERSECURITY & NETWORKING
  {
    id: 'network-security',
    name: 'Network Security',
    category: 'Cybersecurity & Networking',
    summary: 'Securing communication pathways, perimeter awareness, and defensive fundamentals.',
    iconName: 'shield',
  },
  {
    id: 'soc-fundamentals',
    name: 'SOC Fundamentals',
    category: 'Cybersecurity & Networking',
    summary: 'Monitoring principles, alert triage mindset, and security operations basics.',
    iconName: 'radar',
  },
  {
    id: 'computer-networking',
    name: 'Computer Networking',
    category: 'Cybersecurity & Networking',
    summary: 'Protocol layers, routing basics, packet flow, and network architecture.',
    iconName: 'network',
  },

  // WEB DEVELOPMENT & CLOUD
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Development & Cloud',
    summary: 'Semantic document structure and accessible web application foundations.',
    iconName: 'globe',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Development & Cloud',
    summary: 'Responsive layout engineering, design systems, and adaptive styling.',
    iconName: 'palette',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Web Development & Cloud',
    summary: 'Component-driven interactive web interfaces and modular state architecture.',
    iconName: 'atom',
  },
  {
    id: 'node-js',
    name: 'Node.js',
    category: 'Web Development & Cloud',
    summary: 'JavaScript runtime for backend services, APIs, and modern tooling.',
    iconName: 'server',
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    category: 'Web Development & Cloud',
    summary: 'Version control, collaborative branching workflows, and project hosting.',
    iconName: 'git',
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Web Development & Cloud',
    summary: 'Cloud computing concepts, compute/storage fundamentals, and deployment awareness.',
    iconName: 'cloud',
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    category: 'Web Development & Cloud',
    summary: 'Cloud platform fundamentals for scalable applications and AI services.',
    iconName: 'cloud',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Web Development & Cloud',
    summary: 'Containerization concepts for reproducible development and runtime environments.',
    iconName: 'container',
  },
];
