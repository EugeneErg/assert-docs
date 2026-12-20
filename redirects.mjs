// Writes site/: a page for every address of the old site that sends the reader to the same page of
// https://eugeneerg.github.io/docs/assert/, where the documentation lives now.
import { mkdir, writeFile } from 'node:fs/promises';

const target = 'https://eugeneerg.github.io/docs/assert/';

// old page (without .html) → new page, relative to the target
const pages = {
  '': '',
  'guide/chains': 'chains',
  'guide/comparison': 'comparison',
  'guide/compiling': 'compiling',
  'guide/conditions': 'conditions',
  'guide/custom-rules': 'custom-rules',
  'guide/getting-started': 'getting-started',
  'guide/negation': 'negation',
  'guide/operands': 'operands',
  'guide/phpstan': 'phpstan',
  'guide/recipes': 'recipes',
  'guide/rules': 'rules',
  'guide/violations': 'violations',
  'guide/why': 'why',
  'packages/': 'packages/',
  'packages/index': 'packages/',
  'packages/assert': 'packages/assert',
  'packages/http': 'packages/http',
  'packages/icu-i18n-translator': 'packages/icu-i18n-translator',
  'packages/open-api': 'packages/open-api',
  'packages/phpunit': 'packages/phpunit',
  'packages/laravel': 'packages/laravel',
  'packages/symfony': 'packages/symfony'
};

function page(to, script) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved to eugeneerg.github.io/docs/assert</title>
<link rel="canonical" href="${to}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${to}">
<script>${script}</script>
</head>
<body>
<p>The documentation of Assert has moved: <a href="${to}">${to}</a>.</p>
</body>
</html>
`;
}

// the anchor of the old address goes along
const keepHash = (to) => `location.replace(${JSON.stringify(to)} + location.hash);`;

for (const [from, to] of Object.entries(pages)) {
  const file = from === '' || from.endsWith('/') ? `site/${from}index.html` : `site/${from}.html`;
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true });
  await writeFile(file, page(target + to, keepHash(target + to)));
}

// any other address: the same page under the new site when it has one, or its home
const fallback = `var map = ${JSON.stringify(pages)};
var path = location.pathname.replace(/^\\/assert-docs\\/?/, '').replace(/\\.html$/, '');
location.replace(${JSON.stringify(target)} + (map[path] !== undefined ? map[path] : '') + location.hash);`;
await writeFile('site/404.html', page(target, fallback));

console.log(`${Object.keys(pages).length} pages and 404.html written to site/.`);
