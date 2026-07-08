// Seed content into Strapi via REST. One command, pass the target name(s).
//
//   npm run seed                 # everything
//   npm run seed -- home         # just the home page
//   npm run seed -- header footer  # multiple targets
//
// Against a deployed instance (same command, different env):
//   STRAPI_URL=https://<proj>.strapiapp.com STRAPI_WRITE_TOKEN=xxx npm run seed -- header
//
// To add a new page/target: create a data module (e.g. ./about.mjs exporting
// seedAbout()) and add one line to TARGETS below.
import { BASE, requireToken } from "./lib.mjs";
import { seedHome } from "./home.mjs";
import { seedHeader } from "./header.mjs";
import { seedFooter } from "./footer.mjs";

const TARGETS = {
  home: seedHome,
  header: seedHeader,
  footer: seedFooter,
};

const args = process.argv.slice(2).map((a) => a.toLowerCase());
const names =
  args.length === 0 || args.includes("all") ? Object.keys(TARGETS) : args;

const unknown = names.filter((n) => typeof TARGETS[n] !== "function");
if (unknown.length) {
  console.error(
    `Unknown target(s): ${unknown.join(", ")}.\n` +
      `Available: ${Object.keys(TARGETS).join(", ")}, all.`,
  );
  process.exit(1);
}

requireToken();

async function main() {
  console.log(`Seeding ${BASE} → ${names.join(", ")}`);
  for (const name of names) {
    console.log(`[${name}]`);
    await TARGETS[name]();
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error("Seed failed:", e.message);
  process.exit(1);
});
