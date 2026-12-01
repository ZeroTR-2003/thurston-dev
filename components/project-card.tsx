import Link from "next/link";
import { ProjectBrand } from "@/components/project-brand";

type ProjectCardProps = {
  slug: string;
  title: string;
  field: string;
};

export function ProjectCard({ slug, title, field }: ProjectCardProps) {
  return (
    <Link href={`/project/${slug}`} className="card selected-project">
      <ProjectBrand slug={slug} title={title} />
      <div className="selected-project-caption">
        <span className="text-strong font-medium">
          {title}
          <svg className="card-arrow" width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.5 7.5 7.5 2.5M3.5 2.5h4v4" />
          </svg>
        </span>
        <span>{field}</span>
      </div>
    </Link>
  );
}
