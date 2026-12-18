import { useRouterState } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";

import { contact, resumeUrl } from "@/content/portfolio";

const nav = [
  ["/", "Home"],
  ["/projects", "Index"],
  ["/about", "About"],
] as const;

export function ArrowCircle({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 64 40">
      <ellipse cx="32" cy="20" rx="30" ry="18" stroke="currentColor" strokeWidth="2.2" />
      <path className="pf-arrow-line" d="M14 20h34M38 10l10 10-10 10" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

/* The logo's 5 x 5 dot pattern: 1 small, 2 medium, 3 large. */
const LOGO_DOTS = [
  [1, 2, 3, 2, 1],
  [2, 1, 2, 1, 2],
  [3, 2, 1, 2, 3],
  [2, 1, 2, 1, 2],
  [1, 2, 3, 2, 1],
];
const RADIUS = [0, 3.6, 6.4, 9.2];

function DotMark({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" className="pf-dotmark" style={{ "--b": index } as CSSProperties} viewBox="0 0 100 100">
      {LOGO_DOTS.map((row, r) =>
        row.map((size, c) => (
          <circle
            className="pf-dot"
            cx={10 + c * 20}
            cy={10 + r * 20}
            key={`${r}-${c}`}
            r={RADIUS[size]}
            style={{ "--r": r, "--c": c } as CSSProperties}
          />
        )),
      )}
    </svg>
  );
}

export function SiteHeader() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const current = (href: string) =>
    href === "/" ? path === "/" : path === href || (href === "/projects" && path.startsWith("/work"));
  return (
    <header className="pf-header">
      <a aria-label="Minh Tran, home" className="pf-logo" href="/">
        <img alt="Minh Tran logo" height="82" src="/assets/brand/logo.png" width="60" />
      </a>
      <nav aria-label="Main" className="pf-nav">
        {nav.map(([href, label]) => (
          <a aria-current={current(href) ? "page" : undefined} href={href} key={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const words = Array.from({ length: 8 });
  return (
    <footer className="pf-footer">
      <div aria-hidden="true" className="pf-dotband">
        {Array.from({ length: 7 }, (_, i) => (
          <DotMark index={i} key={i} />
        ))}
      </div>

      <div className="pf-footer__links">
        <p>Here are some useful links:</p>
        <ul>
          <li>
            <a href={contact.linkedin} rel="noreferrer" target="_blank">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={contact.instagram} rel="noreferrer" target="_blank">
              Instagram
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`}>Email</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="/projects">Index</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href={resumeUrl} rel="noreferrer" target="_blank">
              Resume (PDF)
            </a>
          </li>
          <li>
            <a href={contact.phoneHref}>{contact.phone}</a>
          </li>
        </ul>
      </div>

      <div className="pf-footer__cta">
        <p className="pf-footer__big">
          Let&apos;s make beautiful
          <br />
          things together
        </p>
        <a aria-label={`Email Minh Tran at ${contact.email}`} className="pf-footer__arrow" href={`mailto:${contact.email}`}>
          <ArrowCircle />
        </a>
      </div>
      <p className="pf-footer__copy">© 2026 by Minh Tran.</p>

      <a className="pf-marquee" href={`mailto:${contact.email}`}>
        <span className="pf-marquee__track">
          {[0, 1].map((k) => (
            <span aria-hidden={k === 1 ? "true" : undefined} className="pf-marquee__group" key={k}>
              {words.map((_, i) => (
                <span className="pf-marquee__item" key={i}>
                  Got a project in mind? Say hi
                  <span aria-hidden="true" className="pf-marquee__star">
                    ✳
                  </span>
                </span>
              ))}
            </span>
          ))}
        </span>
      </a>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="pf-root">
      <a className="pf-skip" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
