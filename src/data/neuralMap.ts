import type { NeuralNode } from '../types/portfolio';

export const neuralMapCenter = {
  id: 'swadhin-raj',
  label: 'SWADHIN RAJ',
  subtitle: 'AI/ML Engineer • GEC Jamui',
  summary:
    'Central engineering hub integrating Artificial Intelligence, Generative AI, Security Operations, and modern Web/Cloud infrastructure.',
};

export const neuralNodes: NeuralNode[] = [
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    shortLabel: 'AI Systems',
    ring: 'inner',
    angleDeg: -90,
    categoryTag: 'CORE INTELLIGENCE',
    accentHex: '#00E5FF',
    summary:
      'Designing decision-support and predictive systems that transform complex domain signals into transparent, human-usable guidance.',
    relatedTechnologies: ['Python', 'Machine Learning', 'Deep Learning', 'Generative AI'],
    connectedNodeIds: ['ml', 'genai', 'web'],
    relatedFocus: 'EduPredict AI (Student Performance Predictor) & B.Tech CSE (AI & ML)',
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    shortLabel: 'Machine Learning',
    ring: 'outer',
    angleDeg: -42,
    categoryTag: 'MODELING PIPELINES',
    accentHex: '#3B82F6',
    summary:
      'Exploring feature engineering, supervised predictive modeling, and structured evaluation using classical and neural frameworks.',
    relatedTechnologies: ['Python', 'Scikit-learn', 'PyTorch', 'Deep Learning'],
    connectedNodeIds: ['ai', 'genai', 'cloud'],
    relatedFocus: 'AI Student Performance Predictor',
  },
  {
    id: 'genai',
    label: 'Generative AI',
    shortLabel: 'Generative AI',
    ring: 'inner',
    angleDeg: 0,
    categoryTag: 'GEN AI RESEARCH',
    accentHex: '#8B5CF6',
    summary:
      'Exploring modern generative architectures and practical AI workflows grounded in dedicated internship training.',
    relatedTechnologies: ['Generative AI', 'Python', 'Deep Learning', 'PyTorch'],
    connectedNodeIds: ['ai', 'ml'],
    relatedFocus: 'NIELIT Patna — 2-Week Generative AI Internship',
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    shortLabel: 'Cybersecurity',
    ring: 'outer',
    angleDeg: 45,
    categoryTag: 'DEFENSIVE SYSTEMS',
    accentHex: '#10B981',
    summary:
      'Focusing on defensive engineering principles and network security awareness to safeguard intelligent software systems.',
    relatedTechnologies: ['Network Security', 'SOC Fundamentals', 'Computer Networking'],
    connectedNodeIds: ['soc', 'networking', 'cloud'],
    relatedFocus: 'Securing Digital Experiences',
  },
  {
    id: 'soc',
    label: 'SOC',
    shortLabel: 'SOC Ops',
    ring: 'inner',
    angleDeg: 90,
    categoryTag: 'SECURITY OPERATIONS',
    accentHex: '#F59E0B',
    summary:
      'Studying Security Operations Center fundamentals, threat visibility, and telemetry-driven security monitoring.',
    relatedTechnologies: ['SOC Fundamentals', 'Network Security', 'Computer Networking'],
    connectedNodeIds: ['cybersecurity', 'networking'],
    relatedFocus: 'Security Monitoring & Defensive Fundamentals',
  },
  {
    id: 'networking',
    label: 'Computer Networking',
    shortLabel: 'Networking',
    ring: 'outer',
    angleDeg: 135,
    categoryTag: 'INFRASTRUCTURE LAYER',
    accentHex: '#06B6D4',
    summary:
      'Understanding core communication protocols, layered routing concepts, and network architectures underlying cloud and security workflows.',
    relatedTechnologies: ['Computer Networking', 'Network Security', 'C', 'Java'],
    connectedNodeIds: ['cybersecurity', 'soc', 'cloud'],
    relatedFocus: 'Protocol Foundations & Network Security',
  },
  {
    id: 'cloud',
    label: 'Cloud Computing',
    shortLabel: 'Cloud & Containers',
    ring: 'inner',
    angleDeg: 180,
    categoryTag: 'SCALABLE RUNTIME',
    accentHex: '#0EA5E9',
    summary:
      'Learning cloud infrastructure, containerization, and scalable deployment practices across modern cloud providers.',
    relatedTechnologies: ['AWS', 'Google Cloud', 'Docker', 'Git & GitHub'],
    connectedNodeIds: ['ml', 'cybersecurity', 'networking', 'web'],
    relatedFocus: 'Reproducible & Scalable Environments',
  },
  {
    id: 'web',
    label: 'Web Development',
    shortLabel: 'Web Systems',
    ring: 'outer',
    angleDeg: -135,
    categoryTag: 'APPLICATION INTERFACE',
    accentHex: '#6366F1',
    summary:
      'Engineering responsive, accessible web interfaces that deliver machine learning insights and collaborative platforms to end users.',
    relatedTechnologies: ['React', 'Node.js', 'HTML', 'CSS', 'Git & GitHub'],
    connectedNodeIds: ['ai', 'cloud'],
    relatedFocus: 'EduPredict AI Interface & VisionX Platform Concept',
  },
];
