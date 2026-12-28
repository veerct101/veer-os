import {
  Code2,
  ExternalLink,
  GitBranch,
  Mail,
  Settings2,
  Terminal,
  Trophy,
} from 'lucide-react';
import { CONTACT_DATA } from '../../data/portfolioData.js';
import './ContactView.css';

function LinkedInMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const PROFILE_ICONS = {
  github: GitBranch,
  leetcode: Code2,
  codeforces: Trophy,
  codechef: Trophy,
};

export function ContactView() {
  return (
    <div className="contact-page">
      <section aria-labelledby="contact-profiles-heading">
        <h2 id="contact-profiles-heading" className="contact-section-title">
          Developer & Competitive Profiles
        </h2>

        <div className="contact-grid">
          {CONTACT_DATA.profiles.map((profile) => {
            const Icon = PROFILE_ICONS[profile.id] ?? Code2;

            return (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel contact-card"
              >
                <div className="contact-card-top">
                  <span className="contact-card-icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <ExternalLink
                    size={15}
                    className="contact-ext-icon"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="contact-card-name">{profile.name}</h3>
                  <p className="contact-card-handle mono">{profile.handle}</p>
                </div>

                <p className="contact-card-desc">{profile.description}</p>
              </a>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="contact-direct-heading">
        <h2 id="contact-direct-heading" className="contact-section-title">
          Direct Channels
        </h2>

        <div className="contact-config-grid">
          {CONTACT_DATA.configurableChannels.map((channel) => {
            const isLinkedIn = channel.id === 'linkedin';
            const iconNode = isLinkedIn ? <LinkedInMark /> : <Mail size={19} />;
            const configuredHref = isLinkedIn
              ? channel.url
              : channel.value
                ? `mailto:${channel.value}`
                : null;

            if (configuredHref) {
              return (
                <a
                  key={channel.id}
                  href={configuredHref}
                  target={isLinkedIn ? '_blank' : undefined}
                  rel={isLinkedIn ? 'noopener noreferrer' : undefined}
                  className="glass-panel contact-card"
                >
                  <div className="contact-card-top">
                    <span className="contact-card-icon" aria-hidden="true">
                      {iconNode}
                    </span>
                    <ExternalLink
                      size={15}
                      className="contact-ext-icon"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="contact-card-name">{channel.name}</h3>
                    <p className="contact-card-handle mono">
                      {channel.value || channel.handle || channel.url}
                    </p>
                  </div>
                </a>
              );
            }

            return (
              <article
                key={channel.id}
                className="glass-panel contact-config-card"
              >
                <div className="contact-card-top">
                  <span className="contact-card-icon is-muted" aria-hidden="true">
                    {iconNode}
                  </span>
                  <span className="contact-config-badge mono">
                    <Settings2 size={12} aria-hidden="true" />
                    Configuration Required
                  </span>
                </div>

                <div>
                  <h3 className="contact-card-name">{channel.name}</h3>
                  <p className="contact-card-desc">{channel.note}</p>
                </div>

                <code className="contact-config-path">{channel.configPath}</code>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
