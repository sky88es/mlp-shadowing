// Email body for the 4-page format. Usage: node daily-reading/make_email4.js <lesson.json>
const d = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'));
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strip = s => String(s).replace(/\*\*/g, '').replace(/ \/ /g, ' ');
const script = `Let's do speaking practice with this script. Read each line to me one at a time, wait for me to repeat it, then correct my pronunciation and grammar.

[DAY ${d.day} · ${d.title}]
${d.lines.map((l, i) => `${i + 1}. ${strip(l.en)}`).join('\n')}

[Daily Talk]
Now role-play these 3 conversations with me. I am "Me" and you play the other person. Do each one twice. The second time, change some details and let me answer freely.
${d.daily_talk.map((t, i) => `
Talk ${i + 1}. ${t.title}
${t.lines.map(l => `${l.s}: ${strip(l.en)}`).join('\n')}`).join('\n')}

Then ask me these questions one by one, and correct my mistakes naturally: ${d.free_talk.map((q, i) => `(${i + 1}) ${q}`).join(' ')}`;
console.log(`<div style="font-family:Arial,'Malgun Gothic',sans-serif;max-width:640px;color:#1d2433;line-height:1.6">
<div style="background:#0b3d91;color:#fff;padding:14px 18px;border-radius:8px"><div style="font-size:12px">DAY ${d.day} · ${esc(d.category)}</div><div style="font-size:20px;font-weight:bold">${esc(d.title)}</div><div style="font-size:14px">${esc(d.title_ko)}</div></div>
<p style="font-size:14px">📎 인쇄용 PDF 4쪽을 첨부했습니다. 1쪽 본문 10문장, 2쪽 쉐도잉, 3~4쪽 Daily Talk 3세트입니다.</p>
<ol style="padding-left:22px">${d.lines.map(l => `<li style="margin-bottom:6px">${esc(strip(l.en))}<br><span style="color:#5d6678;font-size:13px">${esc(l.ko)}</span></li>`).join('')}</ol>
<p style="font-size:14px"><b>오늘의 Daily Talk</b><br>${d.daily_talk.map(t => `${esc(t.place)}: ${esc(t.title)}`).join('<br>')}</p>
<h3 style="color:#0b3d91">🎙 James 말하기 챗용 스크립트</h3>
<pre style="background:#f5f7fb;border:1px dashed #9aa6bf;padding:12px;font-family:Consolas,'Courier New',monospace;font-size:12px;white-space:pre-wrap">${esc(script)}</pre>
<p style="font-size:12px;color:#888">Source: ${esc(d.source.outlet)}, <a href="${esc(d.source.url)}">${esc(d.source.title)}</a></p></div>`);
