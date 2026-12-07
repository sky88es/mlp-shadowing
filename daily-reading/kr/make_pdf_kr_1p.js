// Usage: node daily-reading/kr/make_pdf_kr_1p.js <kr-lesson.json> <out.pdf>
// One-page "쓱 보는" layout: masthead, title, text, short note, one question, action, quote + short 필사.
const fs = require('fs');
const { chromium } = require('playwright');
const [, , inPath, outPath] = process.argv;
const d = JSON.parse(fs.readFileSync(inPath, 'utf8'));
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<em>$1</em>');
const paras = s => String(s ?? '').split(/\n{2,}/).map(p => `<p>${hl(p).replace(/\n/g, '<br>')}</p>`).join('');
const no = String(d.day).padStart(3, '0');
const COLS = 20;
const q = [...String(d.quote || '')];
const rows = Math.max(1, Math.ceil(q.length / COLS));
let grid = '';
for (let r = 0; r < rows * 2; r++) {
  let row = '';
  for (let c = 0; c < COLS; c++) { const ch = r < rows ? (q[r * COLS + c] ?? '') : ''; row += `<span class="cell${r < rows ? ' trace' : ''}">${esc(ch === ' ' ? '' : ch)}</span>`; }
  grid += `<div class="grow">${row}</div>`;
}
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&family=Noto+Sans+KR:wght@400;500;700&family=Cormorant+Garamond:ital,wght@0,500;1,500&display=swap" rel="stylesheet">
<style>
:root{--ink:#1f1d1a;--sub:#7a7368;--acc:#8c2f1b;--leaf:#2f4f3e;--paper:#fbf8f1;--line:#d9d1c2;--grid:#c9a27a}
@page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0;background:var(--paper)}
body{font-family:'Noto Sans KR',sans-serif;color:var(--ink);font-size:9.5pt;line-height:1.7;-webkit-print-color-adjust:exact}
.sheet{width:210mm;height:297mm;padding:16mm 20mm 14mm;position:relative;overflow:hidden}
em{font-style:normal;color:var(--acc);font-weight:700}
.mast{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2.5px solid var(--ink);padding-bottom:5px}
.logo{font-family:'Nanum Myeongjo',serif;font-weight:800;font-size:19pt;line-height:1}
.logo small{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:11pt;color:var(--acc);margin-left:6px}
.issue{text-align:right;font-size:7.5pt;letter-spacing:.12em;color:var(--sub);line-height:1.4}
.issue b{display:block;font-family:'Cormorant Garamond',serif;font-size:17pt;color:var(--ink);font-weight:500;letter-spacing:0}
.kicker{margin-top:9mm;font-size:8pt;letter-spacing:.35em;color:var(--acc);font-weight:700}
h1{font-family:'Nanum Myeongjo',serif;font-weight:800;font-size:23pt;line-height:1.25;margin:5px 0 4px}
.work{font-family:'Nanum Myeongjo',serif;font-size:10pt;color:var(--sub)}
.poem{margin:8mm 0 0 10mm;padding-left:8mm;border-left:1px solid var(--line);font-family:'Nanum Myeongjo',serif;font-size:14pt;line-height:2;white-space:pre-line}
.prose{margin-top:7mm;font-family:'Nanum Myeongjo',serif;font-size:10.5pt;line-height:1.95;text-align:justify}
.prose p{margin:0 0 3mm;text-indent:1em}
.src{margin-top:3mm;font-size:7pt;color:var(--sub)}
.note{margin-top:7mm;font-family:'Nanum Myeongjo',serif;font-size:10.5pt;line-height:1.9;text-align:justify;border-top:.6px solid var(--ink);padding-top:5mm}
.note p{margin:0 0 2.5mm}
.qa{margin-top:6mm;display:grid;grid-template-columns:1fr 1fr;gap:5mm}
.box{border:1px solid var(--line);background:#fffdf7;padding:4mm 5mm}
.box .h{font-size:7.5pt;letter-spacing:.28em;color:var(--leaf);font-weight:700;margin-bottom:1.5mm}
.box .t{font-family:'Nanum Myeongjo',serif;font-size:10.5pt;line-height:1.7}
.box.dark{background:var(--ink);border-color:var(--ink);color:var(--paper)}.box.dark .h{color:#e3b48c}.box.dark em{color:#f0c9a8}
.quote{margin-top:7mm;text-align:center;font-family:'Nanum Myeongjo',serif;font-weight:800;font-size:15pt;line-height:1.5;border-top:.6px solid var(--ink);border-bottom:.6px solid var(--ink);padding:5mm 6mm}
.quote small{display:block;font-weight:400;font-size:8.5pt;color:var(--sub);margin-top:1mm}
.wgrid{margin-top:4mm;border:1.2px solid var(--grid);padding:1.2mm;background:#fffdf7}
.grow{display:grid;grid-template-columns:repeat(${COLS},1fr);margin-bottom:1.6mm}.grow:last-child{margin-bottom:0}
.cell{height:7.6mm;border:.5px solid var(--grid);border-left:none;display:flex;align-items:center;justify-content:center;font-family:'Nanum Myeongjo',serif;font-size:12pt}
.cell:first-child{border-left:.5px solid var(--grid)}.cell.trace{color:#d7cdbd}
.folio{position:absolute;bottom:8mm;left:20mm;right:20mm;display:flex;justify-content:space-between;font-size:7pt;letter-spacing:.18em;color:var(--sub)}
</style></head><body><section class="sheet">
<div class="mast"><div class="logo">매일의 문장<small>Daily Reading</small></div><div class="issue"><b>No. ${no}</b>${esc(d.date)}</div></div>
<div class="kicker">${esc(d.category)}</div><h1>${esc(d.title)}</h1><div class="work">${esc(d.work)}</div>
${d.text_type === 'poem' ? `<div class="poem">${esc(d.text)}</div>` : `<div class="prose">${paras(d.text)}</div>`}
<div class="src">${esc(d.text_source)}</div>
<div class="note">${paras(d.note)}</div>
<div class="qa"><div class="box"><div class="h">생각 한 줄</div><div class="t">${hl(d.question)}</div></div>
<div class="box dark"><div class="h">오늘 하루 한 가지</div><div class="t">${hl(d.action)}</div></div></div>
<div class="quote">${esc(d.quote)}<small>— ${esc(d.quote_by || d.work)}</small></div>
<div class="wgrid">${grid}</div>
<div class="folio"><span>매일의 문장 · No. ${no}</span><span>쓱 읽는 한 장</span></div>
</section></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: outPath, preferCSSPageSize: true, printBackground: true });
  await b.close(); console.log('PDF written:', outPath);
})();
