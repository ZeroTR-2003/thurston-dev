import Link from "next/link";
import { ProjectBrand } from "@/components/project-brand";
import { ScrollPresentation } from "@/components/scroll-presentation";
import { otherWork, portfolioWork } from "@/lib/portfolio-work";
import { atomNam, featuredWork } from "@/lib/featured-work";
import "../presentation.css";

export const metadata = { title: "Projects | Thurston Somseb" };

const archive = [
  { slug: atomNam.slug, title: atomNam.title, description: atomNam.line, href: `/project/${atomNam.slug}` },
  ...otherWork.map(([title, description, href]) => ({ slug: "", title, description, href })),
  ...portfolioWork.map(({ slug, title, line }) => ({ slug, title, description: line, href: `/project/${slug}` })),
];

export default function Projects() {
  return (
    <main className="folio-page">
      <header className="folio-head column"><h1 className="title">Projects</h1></header>
      <ScrollPresentation>
        <section className="stack-track" aria-label="Featured projects">
          <div className="stack-stage">
            <div className="project-deck column">
              {featuredWork.map(work => (
                <article key={work.slug} className="folio-project">
                  <div>
                    <p className="folio-meta">{work.field}</p>
                    <h2>{work.title}</h2>
                    <p className="stack-lede">{work.line}</p>
                    <Link className="folio-link" href={`/project/${work.slug}`}>View project</Link>
                  </div>
                  <ProjectBrand slug={work.slug} title={work.title} />
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollPresentation>
      <section className="column work-index">
        <h2 className="title">Client work &amp; earlier builds</h2>
        <dl>{archive.map(({ slug, title, description, href }) => (
          <div key={title}>
            <dt>
              <ProjectBrand slug={slug || "archive"} title={title} />
              {href?.startsWith("/") ? <Link className="folio-link" href={href}>{title}</Link>
                : href ? <a className="folio-link" href={href}>{title}</a> : title}
            </dt>
            <dd>{description}</dd>
          </div>
        ))}</dl>
      </section>
    </main>
  );
}
