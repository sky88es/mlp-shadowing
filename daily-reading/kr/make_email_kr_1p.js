// Usage: node daily-reading/kr/make_email_kr_1p.js <kr-lesson.json>  -> prints short HTML email body (PDF attached)
const fs = require('fs');
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const no = String(d.day).padStart(3, '0');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b style="color:#8c2f1b">$1</b>');
const S = "'Nanum Myeongjo','Batang','AppleMyungjo',serif";
const paras = s => String(s ?? '').split(/\n{2,}/).map(p => `<p style="margin:0 0 12px">${hl(p).replace(/\n/g, '<br>')}</p>`).join('');
console.log(`<div style="background:#fbf8f1;padding:24px 20px;max-width:600px;margin:0 auto;color:#1f1d1a;font-family:'Malgun Gothic',Arial,sans-serif;line-height:1.8">
<table width="100%" style="border-collapse:collapse;border-bottom:3px double #1f1d1a"><tr><td style="font-family:${S};font-weight:bold;font-size:22px;padding-bottom:6px">매일의 문장</td><td style="text-align:right;font-size:11px;color:#7a7368;padding-bottom:6px">No. ${no} · ${esc(d.date)}</td></tr></table>
<p style="font-size:12px;color:#8c2f1b;font-weight:bold;margin:14px 0 0">📎 한 장짜리 PDF(필사 칸 포함)가 첨부되어 있습니다.</p>
<div style="margin-top:16px;font-size:11px;letter-spacing:5px;color:#8c2f1b;font-weight:bold">${esc(d.category)}</div>
<div style="font-family:${S};font-weight:bold;font-size:24px;line-height:1.3;margin:6px 0 4px">${esc(d.title)}</div>
<div style="font-family:${S};font-size:14px;color:#7a7368">${esc(d.work)}</div>
${d.text_type === 'poem'
  ? `<div style="font-family:${S};font-size:18px;line-height:2;margin:16px 0 4px 8px;padding-left:18px;border-left:1px solid #d9d1c2">${esc(d.text).replace(/\n/g, '<br>')}</div>`
  : `<div style="font-family:${S};font-size:15px;line-height:1.95;margin-top:14px">${paras(d.text)}</div>`}
<p style="font-size:11px;color:#7a7368;margin:6px 0 14px">${esc(d.text_source)}</p>
<div style="font-family:${S};font-size:15px;line-height:1.9;border-top:1px solid #1f1d1a;padding-top:12px">${paras(d.note)}</div>
<div style="background:#fffdf7;border:1px solid #d9d1c2;padding:10px 14px;margin-top:6px;font-family:${S};font-size:15px"><span style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:3px;color:#2f4f3e;font-weight:bold">생각 한 줄</span><br>${hl(d.question)}</div>
<div style="background:#1f1d1a;color:#fbf8f1;padding:10px 14px;margin-top:8px;font-family:${S};font-size:15px"><span style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:3px;color:#e3b48c">오늘 하루 한 가지</span><br>${hl(d.action).replace(/color:#8c2f1b/g, 'color:#f0c9a8')}</div>
<div style="text-align:center;font-family:${S};font-weight:bold;font-size:19px;border-top:1px solid #1f1d1a;border-bottom:1px solid #1f1d1a;padding:16px 8px;margin-top:18px">${esc(d.quote)}</div>
</div>`);
