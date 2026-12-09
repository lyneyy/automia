// Komponen bersama untuk dokumen Word Automia (docx-js).
const fs = require('fs');
const path = require('path');
const d = require('docx');
const { Paragraph, TextRun, Table, TableRow, TableCell, ImageRun, AlignmentType, WidthType, BorderStyle,
  ShadingType, HeadingLevel, LevelFormat, PageNumber, Footer, Header, TableLayoutType } = d;

const ROOT = path.resolve(__dirname, '..', '..');
const FONT = 'Times New Roman';
const PAGE_W = 11906, MARGIN = 1418; // A4, margin 2,5 cm
const CONTENT_W = PAGE_W - 2 * MARGIN; // 9070 DXA

// Petik lurus menjadi petik melengkung: pembuka setelah awal teks, spasi, atau kurung buka; selain itu penutup.
function smartQuotes(t) {
  t = String(t);
  const opener = i => { let j = i - 1; while (j >= 0 && t[j] === '*') j--; return j < 0 || /[\s([{\u201c\u2018]/.test(t[j]); };
  let out = '';
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c === '"') out += opener(i) ? '\u201c' : '\u201d';
    else if (c === "'") out += opener(i) ? '\u2018' : '\u2019';
    else out += c;
  }
  return out;
}
function runs(text, base = {}) {
  text = smartQuotes(text);
  // **tebal** dan _miring_ sederhana
  const out = []; const re = /(\*\*[^*]+\*\*)/g; let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    out.push(t.startsWith('**') ? new TextRun({ text: t.slice(2, -2), bold: true, ...base }) : new TextRun({ text: t.slice(1, -1), italics: true, ...base }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}
const P = (text, opt = {}) => new Paragraph({ children: runs(text, opt.run || {}), alignment: opt.align || AlignmentType.JUSTIFIED,
  spacing: { after: opt.after ?? 120, line: opt.line ?? 300 }, indent: opt.indent, keepNext: opt.keepNext });
const H1 = t => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(smartQuotes(t))] });
const H2 = t => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(smartQuotes(t))] });
const H3 = t => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(smartQuotes(t))] });
const bullet = (t, level = 0) => new Paragraph({ numbering: { reference: 'bullets', level }, children: runs(t), alignment: AlignmentType.JUSTIFIED, spacing: { after: 60, line: 290 } });
const num = (t, ref = 'numbers') => new Paragraph({ numbering: { reference: ref, level: 0 }, children: runs(t), alignment: AlignmentType.JUSTIFIED, spacing: { after: 60, line: 290 } });
const caption = (t, keepNext = true) => new Paragraph({ children: runs(t, { size: 20, italics: false }), alignment: AlignmentType.CENTER, keepNext, spacing: { before: 60, after: 200 } });
const eq = t => new Paragraph({ children: [new TextRun({ text: t, italics: true })], alignment: AlignmentType.CENTER, spacing: { before: 80, after: 120 } });
const placeholder = t => new Paragraph({ children: [new TextRun({ text: smartQuotes(t), highlight: 'yellow', bold: true })], spacing: { after: 120, line: 300 }, alignment: AlignmentType.LEFT });

function image(file, widthPx) {
  const buf = fs.readFileSync(path.join(ROOT, file));
  const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20); // PNG
  const width = widthPx, height = Math.round(h * widthPx / w);
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120, after: 40 }, keepNext: true,
    children: [new ImageRun({ type: 'png', data: buf, transformation: { width, height }, altText: { title: path.basename(file), description: path.basename(file), name: path.basename(file) } })] });
}

const border = { style: BorderStyle.SINGLE, size: 4, color: '9A9A9A' };
const borders = { top: border, bottom: border, left: border, right: border };
function table(header, rows, widths, opt = {}) {
  const total = widths.reduce((a, b) => a + b, 0);
  const cell = (text, isHead, w, align) => new TableCell({
    width: { size: w, type: WidthType.DXA }, borders,
    shading: isHead ? { fill: 'DCE6F2', type: ShadingType.CLEAR, color: 'auto' } : undefined,
    margins: { top: 50, bottom: 50, left: 90, right: 90 },
    children: [new Paragraph({ alignment: align, spacing: { after: 0, line: 260 }, children: runs(String(text), { size: opt.size || 20, bold: isHead || undefined }) })],
  });
  const align = i => (opt.alignNum && i > 0) ? AlignmentType.CENTER : AlignmentType.LEFT;
  return new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: widths, layout: TableLayoutType.FIXED,
    rows: [new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, true, widths[i], align(i))) }),
      ...rows.map(r => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, false, widths[i], align(i))) }))] });
}
const spacer = () => new Paragraph({ children: [], spacing: { after: 60 } });

function doc(children, headerText) {
  return new d.Document({
    creator: 'Kelompok 9', title: headerText,
    styles: {
      default: { document: { run: { font: FONT, size: 24 } } },
      paragraphStyles: [
        { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: FONT, size: 30, bold: true }, paragraph: { alignment: AlignmentType.CENTER, spacing: { before: 0, after: 160 }, keepNext: true } },
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 26, bold: true }, paragraph: { spacing: { before: 300, after: 140 }, keepNext: true, outlineLevel: 0 } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 24, bold: true }, paragraph: { spacing: { before: 220, after: 100 }, keepNext: true, outlineLevel: 1 } },
        { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 24, bold: true, italics: true }, paragraph: { spacing: { before: 160, after: 80 }, keepNext: true, outlineLevel: 2 } },
      ],
    },
    numbering: { config: [
      { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 567, hanging: 283 } } } },
                                       { level: 1, format: LevelFormat.BULLET, text: '◦', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1134, hanging: 283 } } } }] },
      ...['numbers', 'n2', 'n3', 'n4', 'n5', 'n6'].map(ref => ({ reference: ref, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 567, hanging: 340 } } } }] })),
    ] },
    sections: [{
      properties: { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } } },
      headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: headerText, size: 18, color: '666666' })] })] }) },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], size: 20 })] })] }) },
      children,
    }],
  });
}
async function save(document, out) {
  const buf = await d.Packer.toBuffer(document);
  fs.writeFileSync(out, buf); console.log('tersimpan', out);
}
const rnd = (x, k) => { const f = 10 ** k; return (Math.round(Number((x * f).toPrecision(12))) / f).toFixed(k); };
const pct = (x, k = 1) => rnd(100 * x, k).replace('.', ',') + '%';
const dec = (x, k = 3) => rnd(x, k).replace('.', ',');
const readJSON = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
module.exports = { smartQuotes, d, P, H1, H2, H3, bullet, num, caption, eq, image, table, spacer, doc, save, pct, dec, readJSON, placeholder, runs, ROOT, CONTENT_W, AlignmentType, Paragraph, TextRun };
