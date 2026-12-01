import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectBrand } from "@/components/project-brand";
import { atomNam, featuredWork } from "@/lib/featured-work";
import { portfolioWork } from "@/lib/portfolio-work";
import "../../presentation.css";

const projects = [...featuredWork, atomNam, ...portfolioWork];

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getWork(params: Props["params"]) {
  const { slug } = await params;
  return projects.find((work) => work.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const work = await getWork(params);
  return { title: work.title + " | Thurston Somseb", description: work.line };
}

export default function Project({ params }: Props) {
  return (
    <main className="folio-page case-page text-column">
      <Link className="folio-link" href="/project">All projects</Link>
      <Suspense fallback={<div className="case-placeholder" role="status">Loading project…</div>}>
        <ProjectDetails params={params} />
      </Suspense>
    </main>
  );
}

async function ProjectDetails({ params }: Props) {
  const work = await getWork(params);

  return (
    <>
      <header>
        <p className="folio-meta">{work.field} · {work.status}</p>
        <h1 className="title">{work.title}</h1>
        <p className="stack-lede">{work.line}</p>
      </header>
      <ProjectBrand slug={work.slug} title={work.title} />
      <div className="case-copy">
        <p>{work.body}</p>
        {"detail" in work && work.detail && <p>{work.detail}</p>}
        {"tools" in work && work.tools && <p className="folio-meta">{work.tools}</p>}
        {"href" in work && work.href && <a className="folio-link" href={work.href}>Visit {work.title} ↗</a>}
      </div>
      {"photoAlt" in work && work.slug !== "carepoint" && (
        <div className="case-image">
          <Image src={work.photo} alt={work.photoAlt} fill sizes="(max-width: 640px) 92vw, 640px" />
        </div>
      )}
    </>
  );
}
