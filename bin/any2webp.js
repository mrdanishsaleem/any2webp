#!/usr/bin/env node
import { Command } from 'commander';
import fg from 'fast-glob';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs-extra';
import os from 'os';
import pLimit from 'p-limit';
import ora from 'ora';

const program = new Command();

program
  .name('any2webp')
  .description('Batch convert images (recursive) to WebP — no limits.')
  .requiredOption('-i, --input <path>', 'Input file or folder')
  .requiredOption('-o, --output <path>', 'Output folder')
  .option('-q, --quality <n>', 'Quality 0–100 (default 80)', '80')
  .option('--lossless', 'Use lossless WebP', false)
  .option('-c, --concurrency <n>', 'Concurrent jobs (default: CPU count)', String(os.cpus().length))
  .option('--overwrite', 'Overwrite existing .webp files', false)
  .parse(process.argv);

const opts = program.opts();

const input = path.resolve(opts.input);
const output = path.resolve(opts.output);
const quality = parseInt(opts.quality) || 80;
const lossless = !!opts.lossless;
const concurrency = parseInt(opts.concurrency) || os.cpus().length;
const overwrite = !!opts.overwrite;

await fs.ensureDir(output);

const stat = await fs.stat(input).catch(() => null);
if (!stat) {
  console.error('❌ Input not found:', input);
  process.exit(1);
}

let files = [];
if (stat.isFile()) {
  files = [input];
} else {
  files = await fg(`${input.replace(/\\/g, '/')}/**/*.{jpg,jpeg,png,tif,tiff,bmp,gif,avif,heic,webp}`, { onlyFiles: true });
}

if (!files.length) {
  console.log('⚠️  No images found.');
  process.exit(0);
}

const spinner = ora(`Found ${files.length} files — converting...`).start();

let success = 0;
let failed = 0;

const limit = pLimit(concurrency);

await Promise.all(files.map(f =>
  limit(async () => {
    try {
      const rel = path.relative(input, f);
      const outFile = path.join(output, rel).replace(path.extname(f), '.webp');
      await fs.ensureDir(path.dirname(outFile));

      if (!overwrite && await fs.pathExists(outFile)) return;

      const s = sharp(f, { sequentialRead: true });
      const webpOptions = lossless ? { lossless: true } : { quality };
      await s.webp(webpOptions).toFile(outFile);

      success++;
    } catch (err) {
      failed++;
      console.error(`Error converting ${f}:`, err.message);
    }
  })
));

spinner.succeed(`✅ Done — ${success} converted, ${failed} failed.`);
