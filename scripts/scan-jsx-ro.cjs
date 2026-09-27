const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const files = process.argv.slice(2).map((file) => path.resolve(root, file));
const roPattern = /[ăâîșțĂÂÎȘȚ]|\b(?:și|sau|pentru|este|sunt|care|cum|ce|din|cu|în|un|o|nu|dacă|când|despre|lecția|apoi|poate|trebuie)\b/i;

for (const file of files) {
  const source = fs.readFileSync(file, "utf8");
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  function visit(node) {
    if (ts.isJsxText(node)) {
      const text = node.getText(ast).replace(/\s+/g, " ").trim();
      if (text && roPattern.test(text)) {
        const pos = ast.getLineAndCharacterOfPosition(node.getStart(ast));
        console.log(`${path.relative(root, file)}:${pos.line + 1}: ${text}`);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
}
