import React from "react";
import { HERO, LINKS } from "../data/portfolio";
import {
  IconGitHub,
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconPhone,
} from "./Icons";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted">
          {HERO.name} · <span className="font-mono text-xs">Bengaluru</span>
        </p>

        <nav aria-label="Social and direct contact links">
          <ul className="flex flex-wrap items-center justify-center gap-5">
            <li>
              <a
                href={LINKS.emailHref}
                aria-label="Email"
                title={LINKS.email}
                className="text-muted hover:text-ink transition-colors inline-flex items-center gap-1.5 text-sm"
              >
                <IconMail className="w-4 h-4" />
                <span className="sr-only sm:not-sr-only">Email</span>
              </a>
            </li>
            <li>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="text-muted hover:text-ink transition-colors inline-flex items-center gap-1.5 text-sm"
              >
                <IconGitHub className="w-4 h-4" />
                <span className="sr-only sm:not-sr-only">GitHub</span>
              </a>
            </li>
            <li>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="text-muted hover:text-ink transition-colors inline-flex items-center gap-1.5 text-sm"
              >
                <IconLinkedIn className="w-4 h-4" />
                <span className="sr-only sm:not-sr-only">LinkedIn</span>
              </a>
            </li>
            <li>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="text-muted hover:text-ink transition-colors inline-flex items-center gap-1.5 text-sm"
              >
                <IconInstagram className="w-4 h-4" />
                <span className="sr-only sm:not-sr-only">Instagram</span>
              </a>
            </li>
            <li>
              <a
                href={LINKS.phoneHref}
                aria-label={`Phone: ${LINKS.phone}`}
                title={`Phone: ${LINKS.phone}`}
                className="text-muted hover:text-ink transition-colors inline-flex items-center gap-1.5 text-sm"
              >
                <IconPhone className="w-4 h-4" />
                <span className="sr-only sm:not-sr-only">{LINKS.phone}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
};
