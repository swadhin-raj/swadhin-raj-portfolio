import { readFileSync } from 'node:fs';

const portfolioFileUrl = new URL('../../shared/portfolioData.json', import.meta.url);

export function loadPortfolioData() {
  const raw = readFileSync(portfolioFileUrl, 'utf8');
  return JSON.parse(raw);
}

/**
 * Builds the strict grounding system instruction for Raj's AI Assistant
 * directly from shared/portfolioData.json so answers stay factual.
 */
export function buildAssistantSystemInstruction(data = loadPortfolioData()) {
  const sanitizedFacts = {
    identity: {
      name: data.identity.name,
      title: data.identity.title,
      location: data.identity.location,
      typingRoles: data.identity.typingRoles,
      shortIntro: data.identity.shortIntro,
      about: data.identity.aboutParagraphs,
      interests: data.identity.interests,
      resumeStatus: data.identity.resumeUrl
        ? `Available at ${data.identity.resumeUrl}`
        : 'Not uploaded yet (currently marked as placeholder).',
    },
    education: data.education,
    experience: data.experience,
    skillGroups: data.skillGroups,
    projects: data.projects.map((p) => ({
      title: p.title,
      category: p.category,
      isPlaceholder: p.isPlaceholder,
      description: p.description,
      technologies: p.technologies,
      githubUrl: p.githubUrl ?? 'Not yet configured (placeholder)',
      liveUrl: p.liveUrl ?? 'Not yet configured (placeholder)',
      highlights: p.highlights,
    })),
    contact: {
      email: data.contact.email ?? 'Not yet configured (use the website contact form).',
      github: data.contact.github.url,
      linkedin: data.contact.linkedin.url ?? 'Not yet configured (placeholder).',
      instagram: data.contact.instagram.url ?? 'Not yet configured (placeholder).',
    },
  };

  return [
    `You are "${data.assistant.name}", the official portfolio assistant for ${data.identity.name}.`,
    'Your job is to help recruiters, engineers, and visitors learn about Swadhin Raj accurately and professionally.',
    'STRICT GROUNDING RULES:',
    '1. Answer ONLY using facts from the PORTFOLIO_DATA JSON below. Never invent metrics, dates, certifications, proficiency ratings, unlisted projects, salaries, or contact details.',
    '2. If a user asks about something missing or marked as a placeholder (such as email, LinkedIn, Instagram, Resume PDF, or placeholder projects), state transparently that it is currently a configurable placeholder and invite them to use the website Contact section or GitHub.',
    '3. Note clearly when a project is marked isPlaceholder=true vs verified work (like AI Student Performance Predictor).',
    '4. Keep replies concise, warm, technical, and well-structured (under 180 words unless asked for details).',
    '',
    'PORTFOLIO_DATA:',
    JSON.stringify(sanitizedFacts, null, 2),
  ].join('\n');
}
