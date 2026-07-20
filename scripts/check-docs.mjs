import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const ignoredDirectories = new Set(['.git', 'node_modules', 'playwright-report', 'test-results', 'artifacts']);

function markdownFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolutePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      return ignoredDirectories.has(entry.name) ? [] : markdownFiles(absolutePath);
    }

    return entry.isFile() && entry.name.endsWith('.md') ? [absolutePath] : [];
  });
}

function localLinks(markdown) {
  return [...markdown.matchAll(/(?<!!)\[[^\]]*\]\(([^)]+)\)/g)]
    .map((match) => match[1].trim().replace(/^<|>$/g, ''))
    .filter((target) => target && !target.startsWith('#'))
    .filter((target) => !/^(https?:|mailto:)/i.test(target));
}

const errors = [];
const files = markdownFiles(root);

for (const file of files) {
  const markdown = fs.readFileSync(file, 'utf8');

  for (const target of localLinks(markdown)) {
    const targetPath = target.split('#', 1)[0].split('?', 1)[0];

    if (path.isAbsolute(targetPath) || /^[A-Za-z]:[\\/]/.test(targetPath)) {
      errors.push(`${path.relative(root, file)}: absolute link is not portable: ${target}`);
      continue;
    }

    const resolvedPath = path.resolve(path.dirname(file), decodeURIComponent(targetPath));
    if (!fs.existsSync(resolvedPath)) {
      errors.push(`${path.relative(root, file)}: broken link: ${target}`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Documentation OK: ${files.length} Markdown files checked.`);
}
