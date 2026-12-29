const fs = require("node:fs");
const path = require("node:path");

const SOURCE_FILES = ["index.html", "style.css", "tasks.js", "script.js"];
const OUTPUT = "dist";
const version = require("./package.json").version;

function fail(message) {
  console.error("BUILD FAILED ✗");
  console.error("  " + message);
  process.exit(1);
}

console.log("Build de Task Manager Web v" + version);

// 1. Vérifier
for (const file of SOURCE_FILES) {
  if (!fs.existsSync(file)) {
    fail("Fichier introuvable : " + file);
  }
}
const html = fs.readFileSync("index.html", "utf8");
if (!html.includes("{{VERSION}}")) {
  fail("Marqueur {{VERSION}} introuvable dans index.html");
}

// 2. Vider dist/
fs.rmSync(OUTPUT, { recursive: true, force: true });
fs.mkdirSync(OUTPUT);

// 3. Copier les fichiers
for (const file of SOURCE_FILES) {
  fs.copyFileSync(file, path.join(OUTPUT, file));
}

// 4. Inscrire la version
const page = path.join(OUTPUT, "index.html");
fs.writeFileSync(page, html.replace("{{VERSION}}", version));

console.log("BUILD SUCCESS ✓ -> dossier " + OUTPUT + "/");