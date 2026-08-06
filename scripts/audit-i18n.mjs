import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const locales = ["fr", "en", "ar"];

function flatten(value, prefix = "", entries = {}) {
  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === "object" && !Array.isArray(child)) flatten(child, path, entries);
    else entries[path] = child;
  }
  return entries;
}

function placeholders(value) {
  return [...new Set([...String(value).matchAll(/\{([A-Za-z][\w]*)\s*(?:[,}])/g)].map((match) => match[1]))].sort();
}

const dictionaries = Object.fromEntries(
  await Promise.all(
    locales.map(async (locale) => {
      const contents = await readFile(resolve("src", "messages", `${locale}.json`), "utf8");
      return [locale, flatten(JSON.parse(contents))];
    }),
  ),
);
const referenceKeys = Object.keys(dictionaries.fr).sort();
const problems = [];

for (const locale of locales) {
  const entries = dictionaries[locale];
  const keys = Object.keys(entries).sort();
  for (const key of referenceKeys.filter((item) => !keys.includes(item))) problems.push(`${locale}: missing ${key}`);
  for (const key of keys.filter((item) => !referenceKeys.includes(item))) problems.push(`${locale}: unexpected ${key}`);
  for (const [key, value] of Object.entries(entries)) {
    if (typeof value === "string" && !value.trim()) problems.push(`${locale}: empty ${key}`);
    if (typeof value === "string" && /(?:Ã.|Â.|â€|�)/u.test(value)) problems.push(`${locale}: broken encoding ${key}`);
    if (JSON.stringify(placeholders(value)) !== JSON.stringify(placeholders(dictionaries.fr[key]))) {
      problems.push(`${locale}: placeholder mismatch ${key}`);
    }
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`i18n audit passed: ${referenceKeys.length} aligned keys across ${locales.join(", ")}.`);
}
