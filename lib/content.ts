export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#art", label: "Art" },
  { href: "#contact", label: "Contact" },
] as const;

export const services = [
  {
    title: "Identity",
    line: "Marks, type, and the few rules a brand can actually keep.",
  },
  {
    title: "Websites",
    line: "Marketing sites with a clear first screen and a calm reading order.",
  },
  {
    title: "Art direction",
    line: "Campaign stills and the plates that sit beside the type.",
  },
  {
    title: "Motion",
    line: "Refresh, reveal, and hover, tuned so the page never feels busy.",
  },
] as const;

export const facts = [
  { value: "12", label: "Years" },
  { value: "48", label: "Projects" },
  { value: "04", label: "Disciplines" },
] as const;

export const projects = [
  {
    title: "Marrow & Co",
    tag: "Identity",
    line: "A wordmark and paper system for a furniture house.",
    year: "2024",
    place: "Lisbon",
    delivered: "Wordmark, stationery, color",
    image: "/project-marrow.jpg",
  },
  {
    title: "Redline Press",
    tag: "Website",
    line: "A publisher's site held by one red rule.",
    year: "2025",
    place: "Porto",
    delivered: "Site, type, reading order",
    image: "/project-redline.jpg",
  },
  {
    title: "Campo",
    tag: "Art direction",
    line: "A lookbook built from five black plates.",
    year: "2023",
    place: "Lisbon",
    delivered: "Five plates, sequence",
    image: "/project-campo.jpg",
  },
  {
    title: "Sable Hotel",
    tag: "Campaign",
    line: "Launch stills that stay almost entirely in the dark.",
    year: "2026",
    place: "Lisbon",
    delivered: "Stills, poster, launch set",
    image: "/project-sable.jpg",
  },
] as const;

export const experience = [
  {
    year: "2014",
    role: "First studio desk",
    place: "Lisbon",
    focus: "Identity",
    line: "A two-person room. Identity work for houses that wanted less, not more.",
  },
  {
    year: "2018",
    role: "Brand systems",
    place: "Lisbon",
    focus: "Rules",
    line: "Type, color, and rules written so other people could use them without us.",
  },
  {
    year: "2022",
    role: "Sites as the main surface",
    place: "Lisbon",
    focus: "Websites",
    line: "Design and front-end in the same room, so the page matches the sketch.",
  },
  {
    year: "2026",
    role: "Art practice",
    place: "Lisbon",
    focus: "Plates",
    line: "Plates and campaigns held to the same standard as the interface.",
  },
] as const;

export const practices = [
  { index: "01", title: "Identity", line: "Marks, type, and the few rules a brand can keep." },
  { index: "02", title: "Websites", line: "A first screen, then a calm reading order." },
  { index: "03", title: "Plates", line: "Still art held to the same standard as the page." },
] as const;

export const art = [
  { index: "01", title: "Meridian", line: "One slit, held to the right.", image: "/art-meridian.jpg" },
  { index: "02", title: "Chamber", line: "A block and a small red square.", image: "/art-chamber.jpg" },
  { index: "03", title: "Signal", line: "Three bands. The middle one speaks.", image: "/art-signal.jpg" },
  { index: "04", title: "Fold", line: "A tilted field and a thin bar.", image: "/art-fold.jpg" },
  { index: "05", title: "Pair", line: "Two verticals, unequal on purpose.", image: "/art-pair.jpg" },
] as const;
