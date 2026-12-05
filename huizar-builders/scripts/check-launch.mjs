// Launch check: warns, loudly, while content/site.ts still holds placeholders
// that must not go live unconfirmed. Runs after scan-images.mjs before every
// `npm run build` (see "prebuild" in package.json).
//
// It never fails the build: the site hides empty details on its own, and a
// preview deploy must still work. It lists what is missing instead:
//   - an empty CSLB licenseNumber (California treats a website as advertising,
//     so the number must be shown: Business & Professions Code 7030.5),
//   - an empty phone, email or address,
//   - every line still marked TODO-CONFIRM.
// Set LAUNCH_CHECK=strict to make the same findings fail the build instead
// (for example on the production deploy only).
import { readFileSync } from "node:fs";

const file = new URL("../content/site.ts", import.meta.url);
const src = readFileSync(file, "utf8");
const lines = src.split("\n");

const problems = [];

// Empty business details inside the `site` object.
const fields = [
  ["licenseNumber", "empty: the CSLB licence number must appear on every page before launch (B&P Code 7030.5)"],
  ["licenseClass", "empty: the CSLB licence class, for example \"Class B, General Building\""],
  ["phone", "empty: no telephone number is shown anywhere"],
  ["email", "empty: no email address is shown anywhere"],
  ["address", "empty: no office location is shown anywhere"],
];
for (const [name, message] of fields) {
  const i = lines.findIndex((l) => new RegExp(`^\\s*${name}:\\s*(""|''|\`\`)\\s*,`).test(l));
  if (i >= 0) problems.push(`content/site.ts:${i + 1}  site.${name} is ${message}`);
}

// Claims and figures still waiting for the owner's confirmation.
lines.forEach((line, i) => {
  if (!line.includes("TODO-CONFIRM")) return;
  const note = line.slice(line.indexOf("TODO-CONFIRM")).replace(/\s*\*\/\s*$/, "").trim();
  problems.push(`content/site.ts:${i + 1}  ${note.length > 150 ? `${note.slice(0, 147)}...` : note}`);
});

if (problems.length === 0) {
  console.log("Launch check: content/site.ts has a licence number, contact details and no TODO-CONFIRM lines.");
} else {
  const strict = process.env.LAUNCH_CHECK === "strict";
  const bar = "!".repeat(78);
  const out = [
    "",
    bar,
    `!!  WARNING: NOT READY TO LAUNCH. ${problems.length} item(s) in content/site.ts still need the owner.`,
    "!!  Fill in or confirm each one before this site goes live (README.md, \"Launch checklist\").",
    bar,
    ...problems.map((p) => `  - ${p}`),
    bar,
    strict
      ? "!!  LAUNCH_CHECK=strict is set, so the build stops here."
      : "!!  The build continues (set LAUNCH_CHECK=strict to make these items fail it).",
    bar,
    "",
  ];
  console.warn(out.join("\n"));
  if (strict) process.exit(1);
}
