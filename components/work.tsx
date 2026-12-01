import { atomNam, featuredWork } from "@/lib/featured-work";
import { ProjectCard } from "@/components/project-card";

export function Work() {
  return (
    <section id="work" className="column mt-44 scroll-mt-28">
      <h2 className="title reveal mb-10">Selected work</h2>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
        {[...featuredWork, atomNam].map(({ slug, title, field }) => (
          <ProjectCard key={slug} slug={slug} title={title} field={field} />
        ))}
      </div>
    </section>
  );
}
