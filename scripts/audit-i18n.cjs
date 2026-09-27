const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const pages = [];
const sourceFiles = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next") continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(absolute);
    else if (/\.(tsx|ts)$/.test(entry.name)) {
      sourceFiles.push(absolute);
      if (entry.name === "page.tsx" && path.relative(root, absolute).startsWith(`app${path.sep}`)) pages.push(absolute);
    }
  }
}

walk(path.join(root, "app"));
walk(path.join(root, "components"));
walk(path.join(root, "src", "components"));

const dictionary = fs.readFileSync(path.join(root, "lib", "i18n.ts"), "utf8");
const dictionaryKeys = new Set(
  [...dictionary.matchAll(/^\s*"([^"]+)"\s*:/gm)].map((match) => match[1])
);
const missingKeys = [];
const localeUnawarePages = [];

for (const file of pages) {
  const source = fs.readFileSync(file, "utf8");
  if (!/useLocale|useTranslations|translate\(|const\s+tr\s*=/.test(source) && !/<AuthAccess\s*\/?\s*>/.test(source)) {
    localeUnawarePages.push(path.relative(root, file));
  }
}

for (const file of sourceFiles) {
  const source = fs.readFileSync(file, "utf8");
  for (const match of source.matchAll(/\bt\(\s*["']([^"']+)["']/g)) {
    if (!dictionaryKeys.has(match[1])) {
      missingKeys.push(`${path.relative(root, file)}: ${match[1]}`);
    }
  }
}

console.log(`Page files: ${pages.length}`);
console.log(`Pages without locale-aware code: ${localeUnawarePages.length}`);
for (const file of localeUnawarePages) console.log(`  PAGE ${file}`);
console.log(`Translation calls without dictionary entries: ${missingKeys.length}`);
for (const item of missingKeys) console.log(`  KEY  ${item}`);
console.log("Note: this source audit cannot certify hard-coded JSX copy; each listed page still needs a rendered English review.");

if (localeUnawarePages.length || missingKeys.length) process.exitCode = 1;
