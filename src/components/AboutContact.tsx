import React, { useState } from "react";
import { ABOUT_TEXT, CONTACT_PROMPT, LINKS } from "../data/portfolio";
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconGitHub,
  IconLinkedIn,
  IconMail,
} from "./Icons";

export const AboutContact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Leave mailto link accessible
    }
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* About */}
          <div id="about" aria-labelledby="about-heading" className="lg:col-span-6">
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-[-0.025em] leading-tight"
            >
              About
            </h2>
            <p className="mt-5 text-base sm:text-[17px] text-ink-secondary leading-[1.7] max-w-[60ch]">
              {ABOUT_TEXT}
            </p>
          </div>

          {/* Contact */}
          <div
            id="contact"
            aria-labelledby="contact-heading"
            className="lg:col-span-6 lg:border-l lg:border-rule lg:pl-12"
          >
            <h2
              id="contact-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-[-0.025em] leading-tight"
            >
              Contact
            </h2>
            <p className="mt-5 text-base text-ink-secondary leading-relaxed">
              {CONTACT_PROMPT}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={LINKS.emailHref}
                className="inline-flex items-center gap-2 bg-volt text-volt-ink hover:bg-volt-hover px-4 py-2.5 font-mono text-xs sm:text-sm font-medium transition-colors break-all"
              >
                <IconMail className="w-4 h-4 shrink-0" />
                {LINKS.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 bg-void text-ink border border-rule-strong hover:border-volt px-3.5 py-2.5 font-mono text-xs sm:text-sm font-medium transition-colors"
              >
                {copied ? (
                  <>
                    <IconCheck className="w-4 h-4 text-volt" />
                    Copied
                  </>
                ) : (
                  <>
                    <IconCopy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="mt-7 pt-5 border-t border-rule flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <IconGitHub className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <IconLinkedIn className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                Resume
                <IconArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
