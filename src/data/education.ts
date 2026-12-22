import type { EducationItem } from '../types/portfolio';

export const educationData: EducationItem[] = [
  {
    id: 'btech-gec-jamui',
    level: 'UNDERGRADUATE DEGREE',
    title: 'B.Tech in Computer Science & Engineering – AI & ML',
    institution: 'Government Engineering College, Jamui',
    location: 'Bihar, India',
    period: '2024 – 2028',
    statusTag: '4th Semester (Current)',
    metricLabel: 'Current CGPA',
    metricValue: '7.78',
    isCurrent: true,
    highlights: [
      'Specializing in Artificial Intelligence and Machine Learning alongside core Computer Science foundations.',
      'Exploring Generative AI, Deep Learning, Cybersecurity, Network Security, and Cloud Computing.',
    ],
  },
  {
    id: 'class-12',
    level: 'HIGHER SECONDARY',
    title: 'Class 12 (Senior Secondary)',
    institution: null, // DEV PLACEHOLDER: Add school/board name when verified
    location: null,
    period: '2023',
    statusTag: 'Completed',
    metricLabel: 'Percentage',
    metricValue: '87%',
    highlights: ['Completed Class 12 academic curriculum in 2023 with 87% aggregate score.'],
  },
  {
    id: 'class-10',
    level: 'SECONDARY',
    title: 'Class 10 (Matriculation)',
    institution: null, // DEV PLACEHOLDER: Add school/board name when verified
    location: null,
    period: '2021',
    statusTag: 'Completed',
    metricLabel: 'Percentage',
    metricValue: '91%',
    highlights: ['Completed Class 10 foundational education in 2021 with 91% aggregate score.'],
  },
];
