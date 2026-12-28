// 4-page format (2026-12-24~): p1 reading (10 sentences), p2 shadowing, p3-4 Daily Talk x3 + practice.
// Optional `photo` adds p5 Photo Talk (colour photo) and p6 its model answer.
// Usage: node daily-reading/make_pdf4.js <lesson.json> <out.pdf>   (schema: README)
const fs = require('fs');
const { chromium } = require('playwright');
const [, , inPath, outPath] = process.argv;
const d = JSON.parse(fs.readFileSync(inPath, 'utf8'));
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
const plain = s => hl(String(s).replace(/ \/ /g, ' '));
const chunk = s => hl(s).replace(/ \/ /g, ' <span class="sl">/</span> ');
const need = (k, n) => { if (!Array.isArray(d[k]) || d[k].length !== n) throw new Error(`${k} must have ${n} items`); };
need('lines', 10); need('daily_talk', 3);

const talk = (t, i) => `<div class="talk"><div class="tt"><span class="pl">${esc(t.place)}</span>Talk ${i + 1}. ${esc(t.title)}</div><div class="sit">${esc(t.situation_ko)}</div>
${t.lines.map(l => `<div class="ln ${l.s === 'Me' ? 'me' : ''}"><span class="sp">${esc(l.s)}</span><span class="en">${hl(l.en)}</span><span class="ko">${esc(l.ko)}</span></div>`).join('')}
<div class="xp">${t.expressions.map(x => `<b>${esc(x.phrase)}</b> ${esc(x.meaning)}`).join(' &nbsp;·&nbsp; ')}</div>
<div class="sw"><b>바꿔 말하기</b> ${esc(t.swap.pattern)} <span class="opt">→ ${t.swap.options.map(esc).join(' / ')}</span></div></div>`;

const ph = d.photo;
const photo = !ph ? '' : `<section class="pg"><h2>Photo Talk<small>사진 보고 영어로 설명하기 · 준비 45초, 말하기 30초</small></h2>
<img class="ph" src="data:image/jpeg;base64,${fs.readFileSync(ph.file).toString('base64')}">
<div class="foot">Photo: “${esc(ph.title)}” by ${esc(ph.author)}, ${esc(ph.license)} (creativecommons.org/licenses/by/2.0) · ${esc(ph.url)}</div>
<div class="bg"><b>Describe the picture in as much detail as you can.</b><br>① 장소 → ② 가장 눈에 띄는 사람 → ③ 주변 사람과 사물 → ④ 내 느낌, 이 순서로 말하면 됩니다. 모범답안은 뒷장에 있습니다.</div>
<h2>Hints<small>막힐 때만 보기</small></h2>
<table>${[0, 1, 2, 3].map(r => `<tr>${[0, 1].map(c => { const h = ph.hints[r * 2 + c]; return h ? `<td class="w">${esc(h.phrase)}</td><td>${esc(h.meaning)}</td>` : '<td></td><td></td>'; }).join('')}</tr>`).join('')}</table>
<div class="ck3">1차 □ &nbsp; 힌트 없이 □ &nbsp; AI와 □</div></section>
<section class="pg"><h2>Photo Talk 모범답안<small>먼저 말해 본 뒤에 보기</small></h2>
<ol class="rd">${ph.answer.map(l => `<li><span class="en">${hl(l.en)}</span><span class="ko">${esc(l.ko)}</span></li>`).join('')}</ol>
<h2 style="margin-top:16px">만능 틀<small>어떤 사진에도 쓰는 문장</small></h2>
<table>${ph.frames.map(f => `<tr><td class="w">${esc(f.phrase)}</td><td>${esc(f.meaning)}</td></tr>`).join('')}</table>
<h2 style="margin-top:16px">AI가 이어서 물어볼 질문<small>James 챗에서 대답하기</small></h2>
<ol class="rc">${ph.questions.map(q => `<li>${esc(q)}<div class="u"></div></li>`).join('')}</ol></section>`;

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&family=Noto+Sans:wght@400;500&family=Source+Serif+4:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
<style>
:root{--ink:#1d2433;--sub:#5d6678;--acc:#c8102e;--acc2:#0b3d91;--line:#e3e6ee;--soft:#f5f7fb;--mk:#fff1a8}
*{box-sizing:border-box}
body{font-family:'Noto Sans KR','WenQuanYi Zen Hei',sans-serif;color:var(--ink);font-size:10pt;line-height:1.5;margin:0}
mark{background:linear-gradient(var(--mk),var(--mk)) 0 100%/100% 45% no-repeat;color:inherit;font-weight:600}
.pg{height:262mm;overflow:hidden}.pg+.pg{break-before:page}
.cover{background:var(--acc2);color:#fff;padding:14px 18px;border-radius:10px}
.cover .m{font-size:8.5pt;opacity:.85}
.cover h1{font-family:'Source Serif 4',serif;font-size:20pt;line-height:1.2;margin:4px 0 2px}
h2{font-size:12.5pt;margin:0 0 8px;color:var(--acc2)} h2 small{font-weight:400;font-size:9pt;color:var(--sub);margin-left:6px}
.bg{background:var(--soft);border-radius:8px;padding:9px 13px;font-size:9.5pt;margin:10px 0 12px}
ol.rd{margin:0;padding:0;list-style:none;counter-reset:l}
ol.rd li{counter-increment:l;display:grid;grid-template-columns:24px 1fr;gap:0 6px;padding:5.5px 0;border-bottom:1px solid var(--line)}
ol.rd li:before{content:counter(l);color:var(--acc);font-weight:700;font-size:10pt;padding-top:2px}
.en{font-family:'Source Serif 4',serif}
.rd .en{font-size:12.5pt;line-height:1.4}.ko{grid-column:2;color:var(--sub);font-size:9pt}
table{border-collapse:collapse;width:100%;font-size:9.5pt}td{border-bottom:1px solid var(--line);padding:4px 6px}
td.w{font-family:'Source Serif 4',serif;font-weight:700;font-size:11pt}
.ipa{font-family:'Noto Sans',sans-serif;color:var(--acc2)}
.sh li{padding:7.5px 0}.sh .en{font-size:13pt;line-height:1.45}
.sl{color:var(--acc);font-weight:700}
.pr{grid-column:2;font-size:9.5pt;display:flex;justify-content:space-between;gap:10px;margin-top:1px}
.pr b{font-weight:500}.ck{white-space:nowrap;color:var(--sub);letter-spacing:3px}
.talk{border:1px solid var(--line);border-radius:8px;padding:9px 13px;margin-bottom:9px}
.tt{font-weight:700;color:var(--acc2);font-size:11pt}.pl{background:var(--acc);color:#fff;font-size:8pt;border-radius:20px;padding:2px 9px;margin-right:7px}
.sit{font-size:8.5pt;color:var(--sub);margin:2px 0 4px}
.ln{display:grid;grid-template-columns:62px 1fr;gap:0 6px;padding:2px 6px;border-radius:5px}
.ln.me{background:#eef4ff}.sp{font-weight:700;color:var(--sub);font-size:8.5pt;padding-top:2px}.me .sp{color:var(--acc)}
.ln .en{font-size:11pt;line-height:1.4}.ln .ko{font-size:8.5pt;line-height:1.35}
.xp,.sw{font-size:8.8pt;margin-top:5px}.xp b,.sw b{color:var(--acc2)}.opt{color:var(--sub)}
.rc li{margin-bottom:3px;padding-left:2px}.rc{margin:0;padding-left:20px;font-size:9.8pt}
.rc .u{border-bottom:1px solid #aab;height:19px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px;font-size:9pt}
.box{background:var(--soft);border-radius:8px;padding:8px 12px}.box b{color:var(--acc2)}
.ph{display:block;width:100%;max-height:125mm;object-fit:contain;border-radius:8px}.ck3{text-align:right;color:var(--sub);margin-top:12px}
.foot{font-size:7pt;color:var(--sub);margin-top:6px;word-break:break-all}
</style></head><body>
<section class="pg"><div class="cover"><div class="m">DAY ${esc(d.day)} · ${esc(d.category)} · ${esc(d.date)}</div><h1>${esc(d.title)}</h1><div>${esc(d.title_ko)}</div></div>
<div class="bg">${esc(d.background_ko)}</div>
<h2>Reading<small>10문장 · 처음엔 해석을 가리고 읽기</small></h2>
<ol class="rd">${d.lines.map(l => `<li><span class="en">${plain(l.en)}</span><span class="ko">${esc(l.ko)}</span></li>`).join('')}</ol>
<table style="margin-top:12px">${[0, 1, 2].map(r => `<tr>${[0, 1].map(c => { const w = d.words[r * 2 + c]; return w ? `<td class="w">${esc(w.word)}</td><td>${esc(w.meaning)}</td>` : '<td></td><td></td>'; }).join('')}</tr>`).join('')}</table>
<div class="foot">Source: ${esc(d.source.outlet)}, “${esc(d.source.title)}” ${esc(d.source.url)} · 기사를 바탕으로 학습용으로 새로 쓴 글입니다.</div></section>
<section class="pg"><h2>Shadowing<small><span class="sl">/</span> 에서 짧게 쉬기 · 듣고 따라 말할 때마다 □ 체크</small></h2>
<ol class="rd sh">${d.lines.map(l => `<li><span class="en">${chunk(l.en)}</span><span class="pr"><span>${(l.pron || []).map(p => `<b>${esc(p.word)}</b> <span class="ipa">${esc(p.ipa)}</span>`).join(' &nbsp; ')}</span><span class="ck">□□□</span></span></li>`).join('')}</ol>
<div class="bg" style="margin-top:12px"><b>발음 포인트</b><br>${d.pron_tips.map(esc).join('<br>')}</div></section>
<section class="pg"><h2>Daily Talk<small>파란 줄(Me)이 내 대사 · 숫자와 상황은 실제에 맞게 바꿔 말하기</small></h2>${talk(d.daily_talk[0], 0)}${talk(d.daily_talk[1], 1)}</section>
<section class="pg">${talk(d.daily_talk[2], 2)}
<h2 style="margin-top:12px">Say It<small>한국어만 보고 영어로 말하기 (정답은 위 대화에)</small></h2>
<ol class="rc">${d.recall.map(r => `<li>${esc(r)}<div class="u"></div></li>`).join('')}</ol>
<div class="two"><div class="box"><b>지난 편 복습</b><br>${d.review.map(x => `${esc(x.phrase)} · ${esc(x.meaning)}`).join('<br>')}</div>
<div class="box"><b>연습 순서</b><br>${d.plan.map(esc).join('<br>')}</div></div>
<div class="box" style="margin-top:8px;font-size:9.5pt"><b>Free talk</b><br>${d.free_talk.map((q, i) => `${i + 1}. ${esc(q)}`).join('<br>')}</div></section>
${photo}
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setViewportSize({ width: 680, height: 1000 });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.emulateMedia({ media: 'print' });
  const over = await p.evaluate(() => [...document.querySelectorAll('.pg')].map((s, i) => [i + 1, s.scrollHeight - s.clientHeight]).filter(x => x[1] > 1));
  if (over.length) { console.error('OVERFLOW page,px:', JSON.stringify(over)); process.exitCode = 1; }
  await p.pdf({ path: outPath, format: 'A4', printBackground: true, margin: { top: '14mm', bottom: '16mm', left: '15mm', right: '15mm' }, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: `<div style="font-size:7pt;color:#999;width:100%;text-align:center">DAY ${esc(d.day)} · <span class="pageNumber"></span>/<span class="totalPages"></span></div>` });
  await b.close(); console.log('PDF written:', outPath);
})();
