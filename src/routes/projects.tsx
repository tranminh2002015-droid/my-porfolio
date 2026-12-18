import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { ArrowCircle, PageShell } from "@/components/portfolio/chrome";
import { projects } from "@/content/portfolio";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [{ title: "Index | Minh Tran" }] }),
  component: IndexPage,
});

function IndexPage() {
  return (
    <PageShell>
      <section className="pf-index" aria-labelledby="index-title">
        <h1 className="pf-serif pf-rise" id="index-title">
          Index:
        </h1>
        <ol className="pf-index__list">
          {projects.map((p, i) => (
            <li className="pf-rise" key={p.slug} style={{ "--d": i + 1 } as CSSProperties}>
              <a className="pf-index__row" href={`/work/${p.slug}`}>
                <ArrowCircle className="pf-index__arrow" />
                <span className="pf-index__thumb">
                  <img alt="" height={p.images[0].height} loading="lazy" src={p.images[0].src} width={p.images[0].width} />
                </span>
                <span className="pf-index__num">[{String(i + 1).padStart(2, "0")}]</span>
                <span className="pf-index__title">{p.title}</span>
                <span className="pf-index__cat pf-serif">[{p.category}]</span>
              </a>
            </li>
          ))}
        </ol>
      </section>
    </PageShell>
  );
}
