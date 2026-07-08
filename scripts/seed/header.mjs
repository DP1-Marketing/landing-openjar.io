import { upsertSingle } from "./lib.mjs";

export const HEADER = {
  logo: { alt: "Open Jar" },
  navItems: [
    { label: "The problem", href: "#the-problem" },
    { label: "How it works", href: "#how-it-works" },
    { label: "The engine", href: "#the-engine" },
    { label: "Why one place", href: "#why-one-place" },
  ],
  actions: [
    {
      label: "Get early access",
      href: "#early-access",
      variant: "primary",
      size: "lg",
      roundness: "round",
      iconPosition: "right",
    },
  ],
};

export async function seedHeader() {
  console.log("-", await upsertSingle("header", HEADER));
}
