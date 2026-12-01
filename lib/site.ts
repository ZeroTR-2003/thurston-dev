export const footerContact = {
  name: "Thurston Somseb",
  email: "thurstonsmb@gmail.com",
  phone: "+264 81 2583 515",
  city: "Windhoek",
  timeZone: "Africa/Windhoek",
  links: [
    { label: "GitHub", href: "https://github.com/ZeroTR-2003" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thurstonsomseb" },
  ],
};

export const personalPhotos = {
  hero: "/images/9B407F16-8F46-406C-AC66-2A407A5FF440.JPG",
  portrait: "/gallery/portrait.webp",
  outdoors: "/gallery/outdoors.webp",
  closeUp: "/gallery/close-up.webp",
  campus: "/gallery/campus.webp",
  graduation: "/gallery/graduation.webp",
  presentation: "/gallery/presentation.webp",
  classmates: "/gallery/classmates.webp",
  ceremony: "/gallery/ceremony.webp",
};

export const site = {
  ...footerContact,
  firstName: "Thurston",
  role: "software developer",
  portraits: [personalPhotos.portrait, personalPhotos.closeUp, personalPhotos.campus, personalPhotos.graduation],
  cityPhotos: ["/images/windhoek-1.webp", "/images/windhoek-2.webp", "/images/windhoek-3.jpg"],
  mail: "/leo/mail.png",
};

export type Project = {
  title: string;
  kind: string;
  line: string;
  href: string;
  image: string;
  video?: string;
  tint: string;
};

export const rack: { name: string; kind: "tee" | "crewneck"; colour: string; print: string }[] = [
  { name: "Wordmark Tee", kind: "tee", colour: "#1b1b1d", print: "/rack/tee-wordmark.jpg" },
  { name: "Essential Tee", kind: "tee", colour: "#f2f2f3", print: "/rack/tee-essential.jpg" },
  { name: "Run Club Tee", kind: "tee", colour: "#1e2330", print: "/rack/tee-runclub.jpg" },
  { name: "Athletic Crew", kind: "crewneck", colour: "#e6e0d5", print: "/rack/crew-athletic.jpg" },
  { name: "Move Quietly Tee", kind: "tee", colour: "#d8d8d5", print: "/rack/tee-quietly.jpg" },
  { name: "Number Tee", kind: "tee", colour: "#eee8e0", print: "/rack/tee-number.jpg" },
];
