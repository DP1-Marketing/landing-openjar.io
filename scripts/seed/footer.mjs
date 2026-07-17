import { upsertSingle } from "./lib.mjs";

export const FOOTER = {
  tagline: "Open Jar, a Design Pickle product",
  links: [
    { label: "Privacy", href: "https://designpickle.com/privacy-policy", external: true },
    { label: "Terms", href: "https://designpickle.com/terms-of-service", external: true },
    { label: "Talk to us", href: "https://designpickle.com/design-pickle-consultation", external: true },
  ],
};

export async function seedFooter() {
  console.log("-", await upsertSingle("footer", FOOTER));
}
