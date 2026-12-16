import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = path.join(projectRoot, 'dist');

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const file of ['index.html', 'styles.css', 'app.js']) {
  await cp(path.join(projectRoot, file), path.join(outputDirectory, file));
}
for (const directory of ['src', 'assets/images']) {
  await cp(path.join(projectRoot, directory), path.join(outputDirectory, directory), { recursive: true });
}
await cp(path.join(projectRoot, 'public'), outputDirectory, { recursive: true });

console.log(`Static site exported to ${path.relative(projectRoot, outputDirectory)}/`);
