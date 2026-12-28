# Daily English Reading

## ⚠️ 2026-12-28 추가: Photo Talk (토익 스피킹식 사진 설명)
- 매 편 컬러 사진 1장을 넣어 **PDF 6쪽**: 1~4쪽은 아래 12-24 규칙 그대로, 5쪽 사진 + 힌트, 6쪽 모범답안. 메일에는 PDF와 **사진 JPG를 따로** 첨부한다(AI 챗에 올리는 용도).
- 사진은 `python3 daily-reading/find_photo.py '<영어 정규식>' <스크래치패드 폴더> 12`로 찾는다(Open Images, CC BY 2.0). `sheet.jpg`를 보고 고른 뒤 원본을 직접 보고 답안을 쓴다. 캡션은 틀릴 수 있다.
- 고르는 기준: 밝고 선명하며, 사람이 무언가 하고 있고, 배경 사물이 많은 일상 장면. 유명인·이름이 밝혀진 사람, 아이 얼굴 클로즈업, 노출, 술·정치·군대 사진은 쓰지 않는다. 장소는 매번 다르게.
- 출처(제목·작가·라이선스·링크)를 반드시 표기하고, `log.json`에 `photo`(ID)와 `photo_scene`을 남긴다.
- 스키마 `photo`: id, file(절대경로), title, author, license, url, hints[8]{phrase,meaning}, answer[6~7]{en,ko}, frames[5]{phrase,meaning}, questions[3]

## ⚠️ 2026-12-24 변경 (최우선 규칙, 아래 내용과 다르면 이것을 따른다)
- **발송: 매주 월·수 아침 1편, 받는 사람은 `sangwon.park@jbam.co.kr` 한 명.** 금요일 주간 묶음과 평일 매일 발송은 끝.
- **PDF 4쪽 고정**(`make_pdf4.js`): 1쪽 본문 10문장, 2쪽 쉐도잉(끊기 + 어려운 단어 IPA), 3~4쪽 Daily Talk 3세트(집에서 / 회사에서 / 일상에서)와 말하기 연습. 넘치면 `OVERFLOW` 오류가 난다.
- 메일 본문은 `make_email4.js`(James 말하기 챗용 스크립트 포함).
- **이 저장소는 공개다.** 맞춤 대화가 든 lesson JSON과 PDF는 커밋하지 않고 스크래치패드에서 만들어 메일로만 보낸다. 저장소에는 `log.json`(제목·매체·분야·일반화한 장면·표현)만 남긴다.
- 지난 편 표현은 `review`로 다시 넣어 반복 연습이 되게 한다. 장면은 `log.json`과 겹치지 않게.
- 스키마(새 구성): day, date, category, title, title_ko, source{outlet,title,url}, background_ko, lines[10]{en(` / ` 끊기, `**강조**`), ko, pron[]{word,ipa}}, words[6]{word,meaning}, pron_tips[3], daily_talk[3]{place, title, situation_ko, lines[8~9]{s("Me" 또는 상대), en, ko}, expressions[3]{phrase,meaning}, swap{pattern, options[3]}}, recall[5], review[3]{phrase,meaning}, plan[3], free_talk[3]

## ⚠️ 2026-12-15 변경 (이전 규칙, 기록용)
- **국문 메일은 더 이상 보내지 않는다.** (아래 국문 섹션은 기록용)
- **발송은 주 1회: 매주 금요일 아침(KST)** 에 **다음 주 월~금 5편**을 한 번에 보낸다(12-15 사용자: '월-금 할 거 미리 보내줘 뽑게' → 주말분 없음).
  - 5편 lesson JSON(`lessons/<각 날짜>.json`)과 각 PDF를 만든 뒤 `pdfunite`로 합쳐 `pdf/week-<월요일 날짜>.pdf` 1개로 만든다.
  - 메일 1통: 제목 `[Weekly English] <월 날짜>~<일 날짜> · DAY a–b`, 본문은 `node daily-reading/make_week_email.js <pdf 파일명> <json 5개>` 출력, 합친 PDF를 파일 참조로 첨부(filename `WeeklyEnglish_<월>_<일>.pdf`).
  - 12-15(화) 저녁에 이번 주 월~금(DAY 37~41) 묶음을 미리 발송. 12-17 사용자 요청으로 **평일 매일 그날 편 발송도 계속**(주간 작업이 만든 파일을 그대로 재사용). 금요일엔 다음 주 묶음 + 그날 편 둘 다 발송.
- **더 다양하게** (요일별 분야표·3개 매체 순환은 폐지):
  - 매체 풀: CNBC, CNN, The Korea Herald, NPR, Smithsonian Magazine, Atlas Obscura 등(BBC·AP·Guardian은 WebSearch가 막혀 사용 불가). **한 주 5편에서 같은 매체는 최대 2번**, 직전 편과 같은 매체 금지.
  - 주제: 테크, 음식, 여행, 과학, 동물, 우주, 스포츠, 건강, 역사, 환경, 예술·음악, 언어, 일·돈, 사람 이야기, 신기한 뉴스 등. **한 주 5편이 모두 다른 분야**, 최근 14편과도 겹치지 않게.
  - 글 형식을 섞는다(JSON에 `format` 필드): `News`(기사), `Interview`(Q/A 문답), `Dialogue`(두 사람 대화 A:/B:), `Column`(의견 칼럼), `Story`(사람 이야기·내러티브), `Explainer`(Why/How 설명). **한 주에 최소 3가지 형식.** 형식이 달라도 사실은 기사에 근거하고, 대화·인터뷰 형식이면 '기사 내용을 바탕으로 재구성'임을 background_ko에 밝힌다.
- **James 말하기 챗용 스크립트**(사용자 요청 12-15): 모든 메일 본문 끝에 붙여 넣기용 스크립트가 자동으로 들어간다(`speaking.js`, make_email.js·make_week_email.js가 사용). JSON에 `discussion`[3](영어 토론 질문, 그 글에 맞게)을 꼭 쓴다.
- **Daily Talk (2026-12-21~, 사용자 요청)**: 매 편마다 **미국인 일상 대화 3개**(`daily_talk`[3]) + `free_talk`[2~3]을 넣는다. PDF 10번 섹션(새 쪽)과 James 챗 스크립트(롤플레이 → 프리토킹)에 자동 반영.
  - `daily_talk[i]` = {title, situation_ko, lines[6~8]{s:"A"|"B", en, ko}, expressions[2~3]{phrase, meaning}}. 실제 미국인이 일상에서 쓰는 구어체(contractions, small talk, 짧은 리액션 Gotcha / No worries / I'm down 등). 수준은 쉬움~중간.
  - 장면은 사용자 생활에 맞춰 고른다(직장 동료와 스몰토크, 회의·이메일, 아이 학교·픽업·놀이터, 주말 가족 나들이, 교회·모임, 악기 연습, 여행·호텔·공항, 카페·식당·마트 등). 3개는 서로 다른 장면, 그 주 15개 안에서도 겹치지 않게. 본문 기사 주제와 하나쯤 연결되면 좋다.
  - **이 저장소는 공개(public)이므로 사용자 개인정보(이름·가족 구성 세부·교회명 등)를 JSON/README에 쓰지 않는다.** 사용자 배경은 예약 작업 프롬프트에만 있다. 대화는 일반적인 인물(A/B)로 쓴다.
  - PDF는 이제 5~6쪽이 정상(최대 6쪽).
  - 정치·선거·주가 시황·전쟁·사건사고 제외, 수준 Intermediate, 15줄·단어 8·숙어 5·핵심 문장 3·문제 4·빈칸 5는 유지.


매일 아침 7시(KST), 실제 뉴스(The Korea Herald, CNBC, CNN)에서 고른 새 주제로
학습용 지문 15줄과 학습 PDF를 만들어 이메일로 보냅니다.

## 매일 하는 작업 (예약 작업이 이 순서대로 실행)
1. `WebSearch`(allowed_domains: koreaherald.com, cnbc.com, cnn.com, mode: extended)로 최근 2~3일 기사 중 **재미있고 이야기가 있는** 주제 하나를 고른다.
   - 목표는 "읽는 게 즐거운 아침". 딱딱한 정치·선거·주가 시황·전쟁·사건사고는 피한다.
   - 아래 분야를 요일별로 돌린다(같은 분야 연속 금지, `lessons/`의 최근 7개 category를 확인해 겹치지 않게):
     | 요일 | 분야 예시 (매체는 아래 순환 규칙을 따름) |
     |---|---|
     | 월 | 테크·가젯·AI (신기한 신제품, 로봇, 앱 트렌드) |
     | 화 | 음식·여행 (세계 음식 트렌드, 여행지, 호텔·항공 이야기) |
     | 수 | K-컬처·엔터 (K-pop, 드라마, 영화, 웹툰, 한국 생활) |
     | 목 | 과학·우주·동물 (신기한 연구, 동물 이야기, 우주 탐사) |
     | 금 | 돈·커리어·라이프 (재테크 팁, 직장 생활, 소비 트렌드, 유명 CEO 이야기) |
     | 토 | 스포츠·건강 (경기 뒷이야기, 운동·수면·식단 연구) |
     | 일 | 문화·트렌드·사람 (SNS 트렌드, 독특한 사람들 이야기, 브랜드 이야기) |
   - 매체는 매일 번갈아 쓴다: 직전 lesson의 source.outlet 다음 순서로 **CNBC → CNN → The Korea Herald → CNBC …** (같은 매체 연속 금지).
     그날 순서의 매체에 그날 분야의 재미있는 기사가 없으면 분야를 바꾸더라도 매체 순서는 지킨다.
   - 제목은 호기심이 생기게 쓴다(예: "Why Do Koreans Love Convenience Stores?"). warm-up 질문도 재미있게.
2. 기사 내용을 바탕으로 **15줄** 학습용 지문을 새로 쓴다(원문을 복사하지 않음). 수준은 Intermediate(중3~고1): 짧고 쉬운 문장, 어려운 어휘 최소화. 단어 8개, 숙어 5개, 핵심 문장 3개. PDF는 4쪽(최대 5쪽).
   - 각 줄은 의미 단위를 ` / `로 끊고, 주요 단어·숙어는 `**굵게**` 표시한다.
3. 아래 스키마로 `lessons/YYYY-MM-DD.json`을 쓴다. DAY 번호는 기존 lesson 수 + 1.
4. `node daily-reading/make_pdf.js daily-reading/lessons/YYYY-MM-DD.json daily-reading/pdf/YYYY-MM-DD.pdf` → 4쪽(최대 5쪽)인지 `pdfinfo`로 확인.
5. JSON과 PDF를 커밋하고 `ccr-7681b3cb-dx280m` 브랜치에 push한다.
6. 이메일 발송 (받는 사람 `sangwon.park@jbam.co.kr`, `kkh206022@jbam.co.kr`, 제목 `[Daily English] DAY n · <title>`):
   - **기본: Gmail send_message에 PDF를 첨부**한다. attachments의 content에 파일 참조 `sha256:<sha256sum 결과 64자>:<PDF 절대경로>`, filename, mimeType application/pdf를 넣는다(base64를 직접 쓰지 않음). 본문 HTML은 그대로 쓰고 PDF 링크도 남겨 둔다.
   - Brevo 키가 환경에 저장돼 있으면: `daily-reading/send_email.sh <json> <pdf>` → PDF 첨부 발송.
   - 아니면: `node daily-reading/make_email.js <json>` 출력(HTML, 학습 내용 전체 포함)을 그대로 Gmail `send_message`의 htmlBody로 발송.
     본문에 PDF 링크 포함: https://raw.githubusercontent.com/sky88es/mlp-shadowing/ccr-7681b3cb-dx280m/daily-reading/pdf/YYYY-MM-DD.pdf

## JSON 스키마
`lessons/2026-11-08.json` 참고. 필드:
day, date, category, level, title, title_ko, source{outlet,title,url}, background_ko, warmup_q,
lines[15]{en,ko}, words[8]{word,ipa,pos,meaning,synonym,example}, idioms[5]{phrase,meaning,example},
key_sentences[3]{en,note}, questions[4]{q,options?,answer}, blanks[5]{sentence,answer}, output_task

## PDF 구성
학습 루틴(25분) → ① 배경지식 → ② 본문 → ③ 끊어 읽기·해석 → ④ 주요 단어 → ⑤ 숙어·표현
→ ⑥ 핵심 문장·문법 → ⑦ 확인 문제 → ⑧ 빈칸 → ⑨ 말하기·쓰기 → 정답

---

# Daily 국문 읽기 (영어와 함께 매일 발송)

## ⚠️ 2026-12-08부터: 국문은 '쓱 보는 한 장'으로 (사용자 요청)
- 영어와 국문이 비슷하게 느껴진다는 피드백 → **국문은 영어 주제와 엮지 않는다**(intro에서 영어 메일 언급 금지). 요일별 분야(시·서평·고전·에세이·인물·소설·한 주 돌아보기)는 그대로.
- **PDF 1쪽**: `node daily-reading/kr/make_pdf_kr_1p.js <json> daily-reading/kr/pdf/<date>.pdf` → pdfinfo로 **1쪽** 확인.
- **메일 본문**: `node daily-reading/kr/make_email_kr_1p.js <json>` 출력 그대로(첨부 안내 포함, sed 치환 불필요).
- 스키마(1p): day, date, category, title, work, text_type("poem"|"prose"), text(시는 1~3행 인용, 산문은 400~700자), text_source, note(해설 150~250자, 한 문단), question(1개), action(1줄), quote, quote_by.
- 저작권·사실 확인 규칙은 기존과 동일.


생각할 거리를 주는 한국어 글 한 편. 영어 메일을 보낸 직후 별도 메일로 보낸다.

## 요일별 분야
| 요일 | 분야 | 내용 |
|---|---|---|
| 월 | 시 한 편 | **요즘 시인 중심**(2000년대 이후 활동하는 시인: 예) 박준, 안희연, 황인찬, 오은, 김소연, 이병률, 진은영, 문태준, 한강의 시 등). 저작권이 살아 있으므로 **전문 대신 인상적인 1~3행만 인용**하고, 해설과 함께 시집 제목·출판사를 소개해 전문은 직접 찾아 읽게 한다. 저작권 만료 시(윤동주·김소월 등 1962년 이전 사망 시인)는 한 달에 한 번 정도만, 이때는 전문 수록 가능. |
| 화 | 서평 | 최근 몇 년 사이 나온 좋은 책(소설·에세이·인문·과학) 한 권을 골라 직접 쓴 서평(1,200~1,600자). 인용은 짧게 1~2문장만. |
| 수 | 고전 한 구절 | 논어·맹자·장자·도덕경·명심보감·채근담·소크라테스·세네카·마르쿠스 아우렐리우스 등의 한 구절(번역은 직접) + 해설 |
| 목 | 에세이 | 일·관계·시간·습관·행복 등 생각할 주제로 직접 쓴 짧은 에세이(1,200~1,600자) |
| 금 | 인물 이야기 | 한 사람의 선택과 태도를 다룬 이야기(사실 기반, 1,200~1,600자) |
| 토 | 소설 한 장면 | **최근 한국 소설 중심**(한강, 김애란, 정세랑, 최은영, 김연수, 황정은, 천선란 등). 장면을 직접 요약·소개하고 원문은 1~3문장만 인용 + 해설 + 책 정보. 근대소설(김유정·현진건·이효석 등)은 가끔, 이때는 발췌 수록 가능. |
| 일 | 한 주 돌아보기 | 이번 주 영어·국문 주제를 엮은 짧은 글 + 일주일을 돌아보는 질문 |

- 저작권: 생존 작가나 1963년 이후 사망 작가의 시·소설은 전문을 싣지 않고 짧게(1~3행/문장) 인용만 한다. 인용문은 정확해야 하므로 확실히 아는 구절만 쓰고, 확신이 없으면 인용 없이 요약·해설로 쓴다. text_source에 '부분 인용 · 전문은 『시집명』(출판사, 연도)'처럼 표기. 서평·에세이·해설은 직접 쓴다.
- 전문 링크: 요즘 시·소설은 WebSearch로 **정식으로 실린 전문 페이지**(신문 시 연재, 문학 웹진, 출판사·시인 공식 페이지)를 찾아 `full_text_url`/`full_text_label` 필드에 넣는다. 개인 블로그·카페 전재는 링크하지 않는다. 못 찾으면 비워 두고 시집 정보만 적는다.
- 시대 균형: 전체적으로 요즘 작가·요즘 책 위주(최근 10~20년). 고전·근대 작품은 수요일(고전 한 구절)과 가끔의 월·토 정도.
- 사실(연도, 생애 등)은 확실한 것만 쓰고, 불확실하면 빼거나 WebSearch로 확인한다.
- 톤: 차분하고 따뜻하게. 정답을 주기보다 질문을 남긴다.
- **생각의 깊이가 핵심**(전문 수록보다 중요). 매일 아래를 꼭 넣는다:
  - `think`: '오늘의 생각 거리' — 작품/주제를 지금의 일·관계·일상에 연결하는 짧은 글(600~900자). 직장인의 아침에 닿는 구체적 장면 하나로 시작.
  - `other_view`: '다르게 읽기' — 해설과 반대되거나 다른 관점 한 단락(200~400자). 한쪽으로 결론 내리지 않게.
  - `questions` 3개는 깊이를 다르게: ① 나를 돌아보는 질문 ② 내 일·관계에 적용하는 질문 ③ 정답 없는 큰 질문.
  - `action`: '오늘 하루 한 가지' — 오늘 실제로 해볼 수 있는 아주 작은 실천 한 줄.

## 매일 작업
1. `daily-reading/kr/lessons/YYYY-MM-DD.json` 작성 (스키마: `kr/lessons/2026-11-09.json` 참고)
   필드: day, date, category, title, work, intro, text_type("poem"|"prose"), text_heading, text, text_source, full_text_url?, full_text_label?, notes(문단은 빈 줄로 구분), think, other_view, words[3~6]{word,meaning}, questions[3], action, quote
2. `node daily-reading/kr/make_pdf_kr.js <json> daily-reading/kr/pdf/YYYY-MM-DD.pdf` → 2~4쪽 확인
3. 커밋·push 후 `node daily-reading/kr/make_email_kr.js <json>` 출력을 Gmail htmlBody로 발송.
   제목 `[Daily 국문] DAY n · <title>`, 받는 사람 `sangwon.park@jbam.co.kr`, `kkh206022@jbam.co.kr`.
