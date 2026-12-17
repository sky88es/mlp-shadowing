// Usage: node make_week_email.js <pdf filename> <lesson1.json> ... <lesson7.json>
// Prints the weekly email HTML (index of the week's lessons; full content is in the attached PDF).
const fs = require('fs');
const speaking = require('./speaking');
const [pdfName, ...files] = process.argv.slice(2);
const L = files.map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const first = L[0].date.slice(0, 10), last = L[L.length - 1].date.slice(0, 10);
const rows = L.map(d => `<tr>
<td style="padding:10px 8px;border-bottom:1px solid #e3e6ee;vertical-align:top;white-space:nowrap;font-size:12px;color:#5d6678"><b style="color:#0b3d91">DAY ${d.day}</b><br>${esc(d.date)}</td>
<td style="padding:10px 8px;border-bottom:1px solid #e3e6ee;vertical-align:top">
<div style="font-size:11px;color:#c8102e;font-weight:bold">${esc(d.category)}${d.format ? ' · ' + esc(d.format) : ''}</div>
<div style="font-size:15px;font-weight:bold">${esc(d.title)}</div>
<div style="font-size:13px;color:#5d6678">${esc(d.title_ko)}</div>
<div style="font-size:12px;color:#888;margin-top:4px">💭 ${esc(d.warmup_q)}</div>
<div style="font-size:11px;color:#888;margin-top:2px">Source: <a href="${esc(d.source.url)}">${esc(d.source.outlet)}</a></div></td></tr>`).join('\n');
console.log(`<div style="font-family:Arial,'Malgun Gothic',sans-serif;max-width:640px;color:#1d2433;line-height:1.6">
<div style="background:#0b3d91;color:#fff;padding:16px 18px;border-radius:8px">
<div style="font-size:12px;opacity:.85">Weekly English Reading · Intermediate</div>
<div style="font-size:21px;font-weight:bold;margin:6px 0">영어 읽기 ${L.length}편 (${first} ~ ${last})</div>
<div style="font-size:13px">DAY ${L[0].day} – DAY ${L[L.length - 1].day}</div></div>
<p style="text-align:center;margin:16px 0;font-weight:bold;color:#c8102e">📎 ${L.length}편을 합친 인쇄용 PDF(${esc(pdfName)})가 첨부되어 있습니다.<br><span style="font-weight:normal;font-size:13px;color:#5d6678">하루 한 편(약 6쪽)씩, 각 편 마지막 쪽에 정답이 있습니다.</span></p>
<table style="border-collapse:collapse;width:100%">${rows}</table>
${L.map(speaking.html).join('\n')}
<p style="font-size:12px;color:#888;margin-top:20px">모든 지문은 원문 기사를 바탕으로 학습용으로 새로 쓴 글입니다.</p></div>`);
