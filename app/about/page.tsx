import { CylinderGallery } from "@/components/cylinder-gallery";
import { ScrollPresentation } from "@/components/scroll-presentation";
import { personalPhotos, site } from "@/lib/site";
import "../presentation.css";

export const metadata = { title: "About | Thurston Somseb", description: "Software developer in Windhoek and founder of Asiliforge." };

const services = [
  ["Web & mobile development", "I build web and mobile apps with React, Next.js, Flutter and Expo.", "/images/dalert-home.jpg"],
  ["Product engineering", "From the database schema to offline sync, I build the pieces a business needs to run a product.", "/images/dalert-login.jpg"],
  ["AI integration", "I connect language models to practical workflows, including WhatsApp booking assistants and drafted outreach.", "/images/scout-1.jpg"],
  ["Websites & identity", "I build responsive websites, WooCommerce stores and brand identities for small businesses.", "/images/purmirrors-home.jpg"],
  ["Workflow automation", "I write C# applications for M-Files to capture data, check entries and reduce manual onboarding work.", "/images/purmirrors-home2.jpg"],
];

export default function About() {
  const { portrait, closeUp, outdoors, campus, graduation, presentation, classmates, ceremony } = personalPhotos;
  const photos = [portrait, campus, graduation, outdoors, presentation, closeUp, classmates, ceremony];
  const revealPhotos = [site.cityPhotos[0], presentation, classmates];
  const lines = [
    ["I work from", "Windhoek."],
    ["I build for", "shared devices,"],
    ["weak signals", "and real people."],
  ];
  return <main className="folio-page">
    <header className="folio-head text-column"><h1 className="title">About</h1>
      <p>I’m Thurston, a software developer in Windhoek.</p>
    </header>
    <ScrollPresentation>
      <section className="kai-story"><div className="kai-surface" aria-hidden="true" />
        <div className="column"><h2 className="title"><span>How I got started</span></h2>
          <div className="kai-detail"><div aria-hidden="true" className="kai-image" style={{ backgroundImage: `url("${presentation}")` }} />
            <dl><div><dt>First clients</dt><dd>My first paid projects were a WooCommerce store for Pur Mirrors and a brand identity for Waybros Namibia.</dd></div>
            <div><dt>University</dt><dd>I graduated from the University of Namibia in April 2026 with a BSc in Computer Science (Honours).</dd></div>
            <div><dt>Studio</dt><dd>In March 2026 I formalised my freelance work as Asiliforge. Today I build mobile apps, APIs and dashboards.</dd></div></dl>
          </div>
        </div>
      </section>
      <section className="photo-lines" aria-label="How I work">{lines.map(([a,b],i) =>
        <p className="photo-line" key={a}><span>{a}</span>{" "}<span aria-hidden="true" className="inline-photo" style={{ backgroundImage: `url("${revealPhotos[i]}")` }} />{" "}<span>{b}</span></p>
      )}</section>
      <CylinderGallery photos={photos} preview={false} />
      <section className="service-section"><header className="folio-head column"><h2 className="title">What I offer</h2></header>
        {services.map(([title, copy, src]) => <article className="service-pin column" key={title}>
          <div className="service-sheet"><h3>{title}</h3><div className="service-image" aria-hidden="true" style={{ backgroundImage: `url("${src}")` }} /><p>{copy}</p></div>
        </article>)}
      </section>
    </ScrollPresentation>
  </main>;
}
