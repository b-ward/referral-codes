import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

// Run on every build, including CI and deployment, rather than relying on a
// manually remembered check. Validate only local destinations, never fetch links.
export async function checkOutput(directory, basePath = '') {
  const root = path.resolve(directory);
  const files = (await readdir(root, { recursive: true })).filter(file => file.endsWith('.html'));
  for (const file of files) {
    const html = await readFile(path.join(root, file), 'utf8');
    const pageUrl = `https://site.invalid${basePath}/${file.replaceAll('\\', '/')}`;
    for (const [, attribute] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const value = attribute.replaceAll('&amp;', '&');
      const target = new URL(value, pageUrl);
      if (target.origin !== 'https://site.invalid') continue;
      let pathname = decodeURIComponent(target.pathname);
      if (basePath && pathname !== basePath && !pathname.startsWith(`${basePath}/`)) throw new Error(`${file}: link outside project path: ${value}`);
      pathname = pathname.slice(basePath.length).replace(/^\//, '');
      if (!pathname || pathname.endsWith('/')) pathname += 'index.html';
      const destination = path.resolve(root, pathname);
      if (!destination.startsWith(`${root}${path.sep}`)) throw new Error(`${file}: unsafe local destination: ${value}`);
      try {
        if (!(await stat(destination)).isFile()) throw new Error('Not a file');
      } catch { throw new Error(`${file}: missing local link or asset: ${value}`); }
      if (target.hash && destination.endsWith('.html')) {
        const content = await readFile(destination, 'utf8');
        if (!content.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`)) throw new Error(`${file}: missing fragment: ${value}`);
      }
    }
  }
  return files.length;
}
