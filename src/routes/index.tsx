import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { ArrowCircle, PageShell } from "@/components/portfolio/chrome";
import { projects } from "@/content/portfolio";
import type { Project } from "@/content/portfolio";

export const Route = createFileRoute("/")({
  component: Home,
});

function Featured({ p, index }: { p: Project; index: number }) {
  const img = p.images[0];
  return (
    <article
      aria-labelledby={`feat-${p.slug}`}
      className="pf-feature pf-reveal"
      data-layout={index === 0 ? "hero" : "split"}
    >
      <a aria-hidden="true" className="pf-feature__media" href={`/work/${p.slug}`} tabIndex={-1}>
        <img alt="" height={img.height} loading={index === 0 ? "eager" : "lazy"} src={img.src} width={img.width} />
      </a>
      <div className="pf-feature__body">
        <div>
          {p.featured ? (
            <p className="pf-badge">
              <span aria-hidden="true" className="pf-badge__dot" />
              {p.featured}
            </p>
          ) : null}
          <h2 className="pf-serif pf-feature__title" id={`feat-${p.slug}`}>
            <a href={`/work/${p.slug}`}>{p.title}</a>
          </h2>
          <p className="pf-feature__meta">{p.details.slice(0, 2).join(" · ")}</p>
        </div>
        <div className="pf-feature__text">
          <p>{p.description}</p>
          <a className="pf-feature__go" href={`/work/${p.slug}`}>
            <span>View project</span>
            <ArrowCircle />
          </a>
        </div>
      </div>
    </article>
  );
}

function Home() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <PageShell>
      <section className="pf-intro" aria-labelledby="home-title">
        <h1 className="pf-serif pf-rise" id="home-title">
          My Portfolio
        </h1>
        <div className="pf-intro__text pf-rise" style={{ "--d": 1 } as CSSProperties}>
          <p>
            Welcome to my portfolio. Here you&apos;ll find a selection of my work. Explore my projects to learn more
            about what I do.
          </p>
          <p className="pf-intro__tags">
            Graphic &amp; UX/UI Designer · BFA, Bowling Green State University · Silver ADDY Award 2026
          </p>
        </div>
      </section>

      <section aria-label="Featured projects" className="pf-features">
        {featured.map((p, i) => (
          <Featured index={i} key={p.slug} p={p} />
        ))}
      </section>

      <h2 className="pf-serif pf-more-title">More work</h2>
      <ul className="pf-grid" aria-label="More projects">
        {rest.map((p, i) => {
          const img = p.images[0];
          return (
            <li className="pf-tile pf-reveal" key={p.slug} style={{ "--d": (i % 2) + 2 } as CSSProperties}>
              <a href={`/work/${p.slug}`}>
                <span className="pf-tile__frame">
                  <img alt={`${p.title} project cover`} height={img.height} loading="lazy" src={img.src} width={img.width} />
                </span>
                <span className="pf-tile__caption">
                  <span>{p.title}</span>
                  <span className="pf-tile__cat">{p.category}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}
