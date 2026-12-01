import { footerContact } from "@/lib/site";
import { TimeFlip } from "@/components/time-flip";

const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(footerContact.email)}`;

export function Footer() {
  return (
    <footer className="column mt-20 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-line pt-5 pb-16 text-[13px]">
      <span className="text-strong">{footerContact.name}</span>
      <a className="underline-link" href={gmailCompose} target="_blank" rel="noopener noreferrer" aria-label={`Email ${footerContact.email} in Gmail`}>{footerContact.email}</a>
      <a className="underline-link whitespace-nowrap" href={`tel:${footerContact.phone.replace(/\s/g, "")}`}>{footerContact.phone}</a>
      {footerContact.links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="underline-link">
          {link.label}
        </a>
      ))}
      <span className="ml-auto font-mono text-[11px] text-faint">
        <TimeFlip />
      </span>
    </footer>
  );
}
