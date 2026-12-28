export const site = {
  name: "Fitness Buddy",
  tagline: "Fitness Comes Home",
  city: "Ahmedabad",
  cta: { label: "Book my free session", href: "/#book" },
  agency: { name: "BSX Agency", href: "https://buildscalex.in" },
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
