// GALEDECK hand-in program: copies game/ and screenshots/ to the output
// directory and writes dossier.json with the kit library. Node 22 stdlib only.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function clearOutputContents(dir: string): void {
  // Remove only the entries inside the output directory, never the
  // directory itself: the grader owns it and recreating it breaks the run.
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTreeInto(sourceDir: string, targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });
  cpSync(sourceDir, targetDir, { recursive: true });
}

function main(): void {
  clearOutputContents(outputDir);
  copyTreeInto(join(repoRoot, 'game'), join(outputDir, 'game'));
  copyTreeInto(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
  });
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log('GALEDECK dossier written: ' + dossier.length + ' bytes');
}

main();
