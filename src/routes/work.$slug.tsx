import { createFileRoute, notFound } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { PageShell } from "@/components/portfolio/chrome";
import { findProject } from "@/content/portfolio";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const found = findProject(params.slug);
    if (!found) throw notFound();
    return found;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.title} | Minh Tran` },
          { name: "description", content: loaderData.project.description },
        ]
      : [],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const { project: p, prev, next } = Route.useLoaderData();
  const [lead, ...rest] = p.images;
  return (
    <PageShell>
      <article aria-labelledby="project-title" className="pf-project">
        <header className="pf-project__head">
          <div>
            <h1 className="pf-serif pf-rise" id="project-title">
              {p.title}
            </h1>
            <ul className="pf-project__details">
              {p.details.map((d, i) => (
                <li className="pf-rise" key={d} style={{ "--d": i + 1 } as CSSProperties}>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <p className="pf-project__desc pf-rise" style={{ "--d": 2 } as CSSProperties}>
            {p.description}
          </p>
        </header>

        <figure className="pf-project__lead pf-rise" style={{ "--d": 3 } as CSSProperties}>
          <img alt={lead.alt} height={lead.height} src={lead.src} width={lead.width} />
        </figure>
        {rest.length > 0 ? (
          <div className="pf-project__gallery">
            {rest.map((img) => (
              <figure className="pf-reveal" key={img.src}>
                <img alt={img.alt} height={img.height} loading="lazy" src={img.src} width={img.width} />
              </figure>
            ))}
          </div>
        ) : null}

        <nav aria-label="More projects" className="pf-project__pager">
          <a className="pf-pager pf-pager--prev" href={`/work/${prev.slug}`}>
            <span className="pf-pager__label">Previous Project</span>
            <span className="pf-serif">{prev.title}</span>
          </a>
          <a className="pf-pager pf-pager--next" href={`/work/${next.slug}`}>
            <span className="pf-pager__label">Next Project</span>
            <span className="pf-serif">{next.title}</span>
          </a>
        </nav>
      </article>
    </PageShell>
  );
}
