import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { PageShell } from "@/components/portfolio/chrome";
import { awards, contact, education, experience, languages, portrait, resumeUrl, skills, tools } from "@/content/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About | Minh Tran" }] }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <section className="pf-about" aria-labelledby="about-title">
        <div className="pf-about__text">
          <h1 className="pf-serif pf-rise" id="about-title">
            A bit about me:
          </h1>
          <p className="pf-about__lead pf-rise" style={{ "--d": 1 } as CSSProperties}>
            I&apos;m a Graphic &amp; UX/UI designer
          </p>
          <p className="pf-rise" style={{ "--d": 2 } as CSSProperties}>
            Hi, I&apos;m Minh Tran. I specialize in graphic design and UX/UI design, creating visuals and experiences
            that are both functional and eye-catching. Outside of work, I&apos;m a huge gaming enthusiast, which
            inspires me to think creatively and explore new ways to engage people through design. I love blending
            creativity with technology to make things that are not just useful, but also fun and memorable.
          </p>
          <p className="pf-rise" style={{ "--d": 3 } as CSSProperties}>
            Graphic Design graduate and Silver ADDY Award winner with hands-on UX/UI, web, and brand design experience,
            skilled in Figma and Adobe Creative Cloud.
          </p>
          <a
            className="pf-resume-link pf-rise"
            href={resumeUrl}
            rel="noreferrer"
            style={{ "--d": 4 } as CSSProperties}
            target="_blank"
          >
            <span className="pf-resume-link__sheet" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="pf-resume-link__text">
              <span>View my resume</span>
              <span className="pf-resume-link__sub">PDF, opens in a new tab</span>
            </span>
          </a>
          <ul className="pf-about__contact pf-rise" style={{ "--d": 5 } as CSSProperties}>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li>
              <a href={contact.linkedin} rel="noreferrer" target="_blank">
                linkedin.com/in/minh-tran2002
              </a>
            </li>
          </ul>
        </div>
        <figure className="pf-about__photo pf-rise" style={{ "--d": 2 } as CSSProperties}>
          <img alt={portrait.alt} height={portrait.height} src={portrait.src} width={portrait.width} />
        </figure>
      </section>

      <section className="pf-cv" aria-label="Resume">
        <div className="pf-cv__block pf-reveal">
          <h2 className="pf-serif">Experience</h2>
          <ul className="pf-cv__list">
            {experience.map((e) => (
              <li key={e.org}>
                <p className="pf-cv__row">
                  <span>
                    {e.role}, {e.org}
                  </span>
                  <span className="pf-cv__when">{e.when}</span>
                </p>
                <ul className="pf-cv__points">
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="pf-cv__block pf-reveal">
          <h2 className="pf-serif">Education</h2>
          <p className="pf-cv__row">
            <span>
              {education.degree}, {education.school}
            </span>
            <span className="pf-cv__when">{education.when}</span>
          </p>
          <p className="pf-cv__sub">{education.place}</p>
        </div>

        <div className="pf-cv__block pf-reveal">
          <h2 className="pf-serif">Awards &amp; Certifications</h2>
          <ul className="pf-cv__list">
            {awards.map((a) => (
              <li key={a.title}>
                <p className="pf-cv__row">
                  <span>
                    {a.title}, {a.note}
                  </span>
                  <span className="pf-cv__when">{a.when}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="pf-cv__block pf-cv__cols pf-reveal">
          <div>
            <h2 className="pf-serif">Skills</h2>
            <ul className="pf-chips">
              {skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="pf-serif">Tools</h2>
            <ul className="pf-chips">
              {tools.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="pf-serif">Languages</h2>
            <ul className="pf-chips">
              {languages.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
