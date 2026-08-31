const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');
content = content.replace(
  "import * as cheerio from 'cheerio';\nimport pdfParse from 'pdf-parse';",
  "import * as cheerio from 'cheerio';\nimport { createRequire } from 'module';\nconst require = createRequire(import.meta.url);\nconst pdfParse = require('pdf-parse');"
);
fs.writeFileSync('server.ts', content, 'utf8');

let pkg = fs.readFileSync('package.json', 'utf8');
pkg = pkg.replace(
  "--format=cjs --packages=external --sourcemap --outfile=dist/server.cjs",
  "--format=esm --packages=external --sourcemap --outfile=dist/server.js"
);
pkg = pkg.replace(
  '"start": "node dist/server.cjs",',
  '"start": "node dist/server.js",'
);
fs.writeFileSync('package.json', pkg, 'utf8');
