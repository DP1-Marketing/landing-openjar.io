import { upsertSingle } from "./lib.mjs";

export const FOOTER = {
  tagline: "Open Jar, a Design Pickle product",
  links: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Contact", href: "/contact" },
    { label: "Questions? Talk to us", href: "/contact" },
  ],
};

export async function seedFooter() {
  console.log("-", await upsertSingle("footer", FOOTER));
}
