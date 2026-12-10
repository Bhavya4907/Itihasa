import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(dir + "/" + e.name) : [dir + "/" + e.name]);
}
const lines = ["# Platform inventory", "", "Generated from the application source with `npm run audit:platform`. Each control is listed at its declaration. Repeated cards share a declaration. This is a source inventory; release tests exercise selected workflows.", "", "## Routes", "", "| Path | Entry point | Operations |", "|---|---|---|"];
const controls = [], operations = [];
for (const file of files("src").filter(p => /\.tsx?$/.test(p))) {
  const input = fs.readFileSync(file, "utf8");
  const tree = ts.createSourceFile(file, input, ts.ScriptTarget.Latest, true, file.endsWith("tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  if (/src\/app\/.*(?:page\.tsx|route\.ts|sitemap\.ts|robots\.ts)$/.test(file)) {
    const route = file.replace("src/app", "").replace(/\/(page\.tsx|route\.ts)$/, "") || "/";
    const methods = [...input.matchAll(/export async function (GET|POST|PATCH|DELETE|PUT)\(/g)].map(m => m[1]);
    lines.push("| `" + route.replace("sitemap.ts","sitemap.xml").replace("robots.ts","robots.txt") + "` | [" + path.basename(file) + "](../" + file + ") | " + (methods.join(", ") || "Read") + " |");
  }
  function visit(node) {
    const location = tree.getLineAndCharacterOfPosition(node.getStart()).line + 1;
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(tree);
      if (["button","a","Link","input","form","select","textarea","summary"].includes(tag)) {
        const attr = node.attributes.properties.filter(ts.isJsxAttribute);
        const labels = ["aria-label","href","action","name","placeholder","onClick","onChange","onSubmit"].flatMap(name => attr.filter(a => a.name.getText() === name).map(a => a.initializer?.getText().replace(/\s+/g," ").slice(0,100))).filter(Boolean);
        const content = ts.isJsxElement(node.parent) ? node.parent.children.filter(ts.isJsxText).map(n => n.text.trim()).filter(Boolean).join(" ") : "";
        controls.push("- " + file + ":" + location + " · " + tag + " · " + [content, ...labels].filter(Boolean).join(" / ").replaceAll("\n"," "));
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(tree);
  if (file === "src/lib/data/repository.ts") for (const m of input.matchAll(/export (?:async )?function (\w+)/g)) operations.push("- `" + m[1] + "`");
}
lines.push("", "## Repository operations", "", ...operations, "", "## Interactive controls and links", "", ...controls);
fs.writeFileSync("docs/PLATFORM_INVENTORY.md", lines.join("\n") + "\n");
console.log(controls.length + " control declarations, " + operations.length + " repository operations");

