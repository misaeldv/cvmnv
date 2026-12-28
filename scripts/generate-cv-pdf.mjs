import { mkdirSync, createWriteStream } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { cv } from '../src/data/cv.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'public/cv/misael-noriega-valdez-cv.pdf');
mkdirSync(dirname(out), { recursive: true });

const ink = '#111827';
const muted = '#4b5563';
const accent = '#9f1853';
const rule = '#cbd5e1';

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 46, bottom: 46, left: 50, right: 50 },
  info: {
    Title: `${cv.name} — ${cv.role}`,
    Author: cv.name,
    Subject: 'Curriculum vitae',
    Keywords: cv.stack,
  },
});
doc.pipe(createWriteStream(out));

const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;

function heading(text) {
  doc.moveDown(0.55);
  doc.font('Helvetica-Bold').fontSize(9).fillColor(accent).text(text.toUpperCase(), {
    characterSpacing: 0.6,
  });
  doc.moveDown(0.25);
  const y = doc.y;
  doc.moveTo(doc.page.margins.left, y).lineTo(doc.page.margins.left + width, y)
    .lineWidth(0.6).strokeColor(rule).stroke();
  doc.moveDown(0.3);
}

function bullet(text) {
  doc.font('Helvetica').fontSize(9.2).fillColor(ink).text(`· ${text}`, {
    width: width - 10,
    indent: 10,
    lineGap: 1.5,
  });
}

// Header
const photoSize = 92;
const photoX = doc.page.width - doc.page.margins.right - photoSize;
const photoY = doc.page.margins.top;
doc.image(resolve(root, 'public/img/retrato.jpg'), photoX, photoY, {
  width: photoSize,
  height: photoSize,
});
doc.rect(photoX, photoY, photoSize, photoSize).lineWidth(0.75).strokeColor(rule).stroke();
const headerWidth = width - photoSize - 18;

doc.font('Helvetica-Bold').fontSize(20).fillColor(ink).text(cv.name, { width: headerWidth });
doc.font('Helvetica').fontSize(11).fillColor(ink).text(cv.role, { width: headerWidth });
doc.moveDown(0.15);
doc.font('Helvetica').fontSize(9).fillColor(muted)
  .text(`${cv.location} · ${cv.mode}`, { width: headerWidth });
doc.font('Helvetica').fontSize(9).fillColor(muted)
  .text(`misaelnv.dev · linkedin.com/in/misaelnv · github.com/misaeldv`, { width: headerWidth });
doc.y = Math.max(doc.y, photoY + photoSize);

// Perfil
heading('Perfil');
doc.font('Helvetica').fontSize(9.8).fillColor(ink)
  .text(cv.about.replace(/…$/, ''), { width, align: 'left', lineGap: 2.5 });

// Experiencia
heading('Experiencia');
for (const r of cv.roles) {
  doc.font('Helvetica-Bold').fontSize(10.3).fillColor(ink).text(r.title);
  doc.font('Helvetica').fontSize(9.2).fillColor(muted)
    .text(`${r.company} · ${r.period}`);
  doc.font('Helvetica').fontSize(9.3).fillColor(ink).text(r.scope, { width });
  doc.moveDown(0.25);
}
doc.font('Helvetica').fontSize(9).fillColor(muted)
  .text(`Trayectoria por empleador: ${cv.employers.map((e) => `${e.name} (${e.period}, ${e.total})`).join('; ')}.`, { width });

// Iniciativas
heading('Iniciativas recientes');
for (const it of cv.initiatives) {
  doc.font('Helvetica-Bold').fontSize(9.4).fillColor(ink).text(it.title);
  doc.font('Helvetica').fontSize(8.8).fillColor(ink).text(it.text, { width, lineGap: 1.2 });
  doc.moveDown(0.15);
}

// Logros
heading('Logros');
bullet(cv.achievements);

// Que hago
heading('Qué hago');
for (const c of cv.capabilities) {
  doc.font('Helvetica-Bold').fontSize(9.6).fillColor(ink).text(`${c.title}: `, { continued: true });
  doc.font('Helvetica').fontSize(9.6).fillColor(ink).text(c.line, { width });
  doc.moveDown(0.1);
}
doc.font('Helvetica').fontSize(9).fillColor(muted).text(`Stack: ${cv.stack}.`, { width });

// Capacidades
heading('Capacidades');
for (const a of cv.aptitudes) bullet(a);

// Habilidades clave
heading('Habilidades clave');
for (const s of cv.strengths) bullet(s);

// Formacion, certificaciones y cursos
heading('Formación y certificaciones');
doc.font('Helvetica-Bold').fontSize(9.6).fillColor(ink).text(cv.education.degree);
doc.font('Helvetica').fontSize(9.1).fillColor(muted).text(cv.education.institution);
doc.moveDown(0.3);
doc.font('Helvetica-Bold').fontSize(9.2).fillColor(ink).text('Certificaciones');
for (const c of cv.certifications) bullet(`${c.name}, ${c.issuer}${c.date ? `, ${c.date}` : ''}`);
doc.moveDown(0.2);
doc.font('Helvetica-Bold').fontSize(9.2).fillColor(ink).text('Cursos');
for (const c of cv.courses) bullet(c);

doc.end();
await new Promise((res, rej) => doc.on('end', res).on('error', rej));
console.log(`wrote ${out}`);
