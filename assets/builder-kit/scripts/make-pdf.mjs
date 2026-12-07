import { readFileSync, writeFileSync } from 'node:fs';
import { PDFDocument, StandardFonts } from 'pdf-lib';

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error('Usage: pnpm make-pdf <in.txt> <out.pdf>');
  process.exit(1);
}

const FONT_SIZE = 11;
const MARGIN = 50;
const LINE_HEIGHT = FONT_SIZE * 1.4;

const document = await PDFDocument.create();
const font = await document.embedFont(StandardFonts.Helvetica);
const lines = readFileSync(input, 'utf8').split(/\r?\n/);

let page = document.addPage();
let y = page.getHeight() - MARGIN;
for (const line of lines) {
  if (y < MARGIN) {
    page = document.addPage();
    y = page.getHeight() - MARGIN;
  }
  page.drawText(line, { x: MARGIN, y, size: FONT_SIZE, font });
  y -= LINE_HEIGHT;
}

writeFileSync(output, await document.save());
