import {
  portfolioData,
  type PlaceholderDialogInfo,
  type SocialLinkConfig,
} from '../data/portfolio';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './BrandIcons';

interface FooterProps {
  onOpenPlaceholder: (info: PlaceholderDialogInfo) => void;
}

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onOpenPlaceholder }: FooterProps) {
  const { identity, contact } = portfolioData;

  const renderSocialIcon = (social: SocialLinkConfig, IconComponent: typeof GitHubIcon) => {
    if (social.url) {
      return (
        <a
          key={social.label}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11131A] text-[#A1A1AA] transition hover:border-[#38BDF8]/60 hover:text-white"
        >
          <IconComponent className="h-4 w-4" />
        </a>
      );
    }

    return (
      <button
        key={social.label}
        type="button"
        onClick={() =>
          onOpenPlaceholder({
            title: `${social.label} Link Placeholder`,
            message:
              social.placeholderNote || `Configure your ${social.label} profile URL.`,
            configHint: `shared/portfolioData.json -> contact.${social.label.toLowerCase()}.url`,
          })
        }
        aria-label={`${social.label} (Placeholder)`}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#11131A] text-[#A1A1AA] transition hover:border-[#8B5CF6]/60 hover:text-white"
      >
        <IconComponent className="h-4 w-4" />
      </button>
    );
  };

  return (
    <footer className="border-t border-white/8 bg-[#08090D] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          {/* SR Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-[#11131A] text-sm font-extrabold text-white">
              {identity.brandMark}
            </span>
            <div>
              <p className="text-sm font-bold text-white">{identity.name}</p>
              <p className="text-xs text-[#A1A1AA]">{identity.title}</p>
            </div>
          </div>

          {/* Quick Nav */}
          <nav aria-label="Footer Quick Navigation" className="flex flex-wrap gap-4 text-xs">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-medium text-[#A1A1AA] transition hover:text-[#38BDF8]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2.5">
            {renderSocialIcon(contact.github, GitHubIcon)}
            {renderSocialIcon(contact.linkedin, LinkedInIcon)}
            {renderSocialIcon(contact.instagram, InstagramIcon)}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-white/8 pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {identity.name}. Built with React, Tailwind CSS, Express &amp; MongoDB.
          </p>
          <p className="font-mono text-[11px] text-[#A1A1AA]">
            GEC Jamui • Bihar Engineering University
          </p>
        </div>
      </div>
    </footer>
  );
}
