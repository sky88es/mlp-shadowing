// Builds the copy-paste speaking script for the user's "James" English speaking chat.
const strip = s => String(s || '').replace(/\*\*/g, '').replace(/\s*\/\s*/g, ' ').replace(/\s+/g, ' ').trim();
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function text(d) {
  const disc = (d.discussion && d.discussion.length ? d.discussion : [d.warmup_q_en || 'What did you find most interesting in this story?', 'Would you like to try this yourself? Why or why not?', 'How is this similar to or different from life in Korea?']).slice(0, 3);
  return `Let's do speaking practice with this script. Read each line to me one at a time, wait for me to repeat it, then correct my pronunciation and grammar. After all ${d.lines.length} lines, ask me the 3 discussion questions at the end.

[DAY ${d.day} · ${strip(d.title)}]
${d.lines.map((l, i) => `${i + 1}. ${strip(l.en)}`).join('\n')}

Discussion: ${disc.map((q, i) => `(${i + 1}) ${strip(q)}`).join(' ')}`;
}
function html(d) {
  return `<h3 style="color:#0b3d91">🎙 James 말하기 챗용 스크립트 (DAY ${d.day})</h3>
<p style="font-size:12px;color:#5d6678;margin:0 0 6px">아래 상자 안 내용을 통째로 복사해 James 영어 말하기 챗에 붙여 넣으세요.</p>
<pre style="background:#f5f7fb;border:1px dashed #9aa6bf;padding:12px;font-family:Consolas,'Courier New',monospace;font-size:12px;white-space:pre-wrap;word-break:break-word;margin:0 0 12px">${esc(text(d))}</pre>`;
}
module.exports = { text, html };
