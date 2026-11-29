#!/usr/bin/env node
/**
 * Launch gate for 3S Sushi phase 1.
 *
 * This script deliberately fails until the owner-supplied launch data and
 * production environment are present. It is intentionally stricter than the
 * build: a preview with placeholders is fine, a public launch is not.
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const blockers = [];
const warnings = [];

for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(resolve(root, file));
  } catch {
    // Missing env files are fine; the checks below report what is missing.
  }
}

function value(name) {
  return process.env[name]?.trim() ?? "";
}

function read(relativePath) {
  return readFileSync(resolve(root, relativePath), "utf8");
}

const siteUrl = value("NEXT_PUBLIC_SITE_URL");
if (!siteUrl) {
  blockers.push("NEXT_PUBLIC_SITE_URL is not set.");
} else {
  try {
    const url = new URL(siteUrl);
    if (url.protocol !== "https:") {
      blockers.push("NEXT_PUBLIC_SITE_URL must use https://.");
    }
    if (
      ["localhost", "127.0.0.1", "0.0.0.0"].includes(url.hostname) ||
      url.hostname.endsWith(".example")
    ) {
      blockers.push("NEXT_PUBLIC_SITE_URL still points at a local/example host.");
    }
  } catch {
    blockers.push("NEXT_PUBLIC_SITE_URL is not a valid URL.");
  }
}

for (const name of [
  "RESEND_API_KEY",
  "RESERVATION_TO_EMAIL",
  "RESERVATION_FROM_EMAIL",
]) {
  if (!value(name)) blockers.push(`${name} is not set.`);
}

const toEmail = value("RESERVATION_TO_EMAIL");
if (toEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(toEmail)) {
  blockers.push("RESERVATION_TO_EMAIL is not a valid email address.");
}

const fromEmail = value("RESERVATION_FROM_EMAIL");
if (fromEmail && !fromEmail.includes("@")) {
  blockers.push("RESERVATION_FROM_EMAIL is not a valid sender.");
}

const legalCopy = read("src/components/legal/copy.ts");
const legalPlaceholderPatterns = [
  /\[FEHLT/,
  /\[MISSING/,
  /\[THIẾU/,
  /\[PRÜFEN/,
  /\[CHECK/,
  /\[KIỂM TRA/,
  /Platzhalter – vor Launch/,
  /Placeholder – replace before launch/,
  /Bản tạm – thay thế trước khi ra mắt/,
];
if (legalPlaceholderPatterns.some((pattern) => pattern.test(legalCopy))) {
  blockers.push(
    "Legal copy still contains placeholders in src/components/legal/copy.ts.",
  );
}

const siteContent = read("src/content/site.ts");
if (/vorläufig|provisional|tạm thời/i.test(siteContent)) {
  blockers.push(
    "Opening hours are still marked provisional in src/content/site.ts.",
  );
}

if (!existsSync(resolve(root, ".next/standalone/server.js"))) {
  warnings.push(
    "No standalone build found. Run `NEXT_PUBLIC_SITE_URL=... pnpm build` before packaging.",
  );
}

if (legalCopy.includes("Platzhalter") || legalCopy.includes("placeholder")) {
  warnings.push(
    "Have the German Impressum/Datenschutz reviewed by a lawyer or tax adviser.",
  );
}

if (blockers.length > 0) {
  console.error(`Launch check: BLOCKED (${blockers.length})`);
  for (const blocker of blockers) console.error(`- ${blocker}`);
  if (warnings.length > 0) {
    console.error("\nWarnings:");
    for (const warning of warnings) console.error(`- ${warning}`);
  }
  process.exit(1);
}

console.log("Launch check: PASS");
for (const warning of warnings) console.log(`Warning: ${warning}`);
