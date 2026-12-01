import Image from "next/image";

const brandSymbols: Record<string, string> = {
  "pur-mirrors": "pur-mirrors",
  asiliforge: "asiliforge",
  scout: "scout",
  dalert: "dalert",
  atomnam: "atomnam",
};

function Wordmark({ slug, title }: { slug: string; title: string }) {
  switch (slug) {
    case "pur-mirrors":
      return <span className="brand-pur-type">PUR<span>.</span><small>MIRRORS</small></span>;
    case "asiliforge":
      return <span className="brand-forge-type">asiliforge<span>.</span></span>;
    case "scout":
      return <span className="brand-scout-type"><small>ASILIFORGE</small><em>Scout</em></span>;
    case "dalert":
      return <span className="brand-dalert-type"><em>d</em>alert</span>;
    case "atomnam":
      return <span className="brand-atom-type">Atom<span>Nam</span></span>;
    default:
      return <span className="brand-type">{title}</span>;
  }
}

export function ProjectBrand({ slug, title }: { slug: string; title: string }) {
  const symbol = brandSymbols[slug];

  return (
    <div className={`project-brand brand-${slug}`} aria-hidden="true">
      {slug === "carepoint" ? (
        <Image className="brand-carepoint-mark" src="/images/project-marks/carepoint.webp" width={890} height={420} alt="" unoptimized />
      ) : (
        <div className="brand-lockup">
          {symbol && (
            <span className="brand-symbol">
              <Image src={`/images/project-marks/${symbol}-symbol.svg`} alt="" width={96} height={96} unoptimized />
            </span>
          )}
          <Wordmark slug={slug} title={title} />
        </div>
      )}
    </div>
  );
}
