import type { CertificationItem } from '../types/portfolio';

export const certificationsData: CertificationItem[] = [
  {
    id: 'nielit-patna-genai-cert',
    title: 'Generative AI Internship Certificate',
    issuer: 'NIELIT, Patna',
    domain: 'Generative Artificial Intelligence (Gen AI)',
    duration: '2 Weeks',
    location: 'Patna, Bihar',
    // DEV PLACEHOLDERS — Populate once verified from uploaded certificate scan.
    date: null,
    credentialId: null,
    imageUrl: null,
    verified: true,
  },
];

/**
 * DEV PLACEHOLDER SCHEMA FOR FUTURE ACHIEVEMENTS & CERTIFICATIONS
 * Append verified certifications, hackathon awards, or cloud/security credentials here.
 * Keep unverified entries commented out so fake achievements are never published.
 */
export const futureAchievementPlaceholders: CertificationItem[] = [];
