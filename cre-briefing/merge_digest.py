#!/usr/bin/env python3
"""Merge our researched sector items with 부동산플래닛 '간추린 뉴스' headlines into data['digest'].

  python3 cre-briefing/merge_digest.py data/YYYY-MM-DD.json /tmp/cre/bdsplanet.json
Our items (with one-line summaries) come first; curated headlines follow. Duplicates (same URL) are dropped.
Residential / start-up / local-issue sections are skipped (commercial focus).
"""
import json
import sys

ORDER = [
    ("Office", "오피스", "🏢"), ("Hotel", "호텔", "🏨"), ("Retail", "리테일", "🛍️"),
    ("Data Center", "데이터센터", "🖥️"), ("Logistics", "물류", "📦"),
    ("Development", "개발 · 리츠 · 펀드", "🏗️"), ("Global", "해외", "🌏"), ("Macro", "금리 · 경제", "📈"),
]
OURS = {"Office": "Office", "Hotel": "Hotel", "Retail": "Retail", "Data Center": "Data Center",
        "Logistics": "Logistics", "REITs": "Development", "Development": "Development", "Global": "Global", "Macro": "Macro"}


HOUSING = ("가구", "재건축", "재개발", "정비사업", "집값", "전월세", "전셋값", "주담대", "청약", "아파트", "모아주택", "빌라", "리모델링", "주공", "3040", "내 집", "가로주택", "공공주택", "임대주택")


def bdsp_cat(section):
    head, _, sub = section.partition("\n")
    head = head.strip().lower()
    if head.startswith("office"):
        return "Office"
    if head.startswith("retail"):
        return "Retail"
    if head.startswith("development"):
        return "Development"
    if head.startswith("global"):
        return "Global"
    if head.startswith("economic"):
        return "Macro"
    if head.startswith("real estate trend"):
        if "오피스텔" in sub:
            return None  # residential officetel trend
        for k, c in [("물류", "Logistics"), ("호텔", "Hotel"), ("데이터", "Data Center"), ("오피스", "Office"),
                     ("리테일", "Retail"), ("상가", "Retail")]:
            if k in sub:
                return c
        return None  # housing-supply trend etc. -> skip
    return None  # housing, start-up, local issues -> skip


def main():
    path, bpath = sys.argv[1], sys.argv[2]
    d = json.load(open(path, encoding="utf-8"))
    b = json.load(open(bpath, encoding="utf-8"))
    seen = {x.get("url") for x in d.get("deals", [])}
    seen.add(d["brief"]["url"])
    for g in d.get("regulation", []):  # regulation items already shown with summaries
        seen.update(i.get("url") for i in g.get("items", []))
    cats = {c: [] for c, _, _ in ORDER}
    for g in d.get("sectors", []):
        c = OURS.get(g["tag"])
        for it in g["items"]:
            if c and it.get("url") not in seen:
                seen.add(it.get("url"))
                cats[c].append({**it, "media": it.get("src", ""), "own": True})
    # use the edition unless an earlier briefing already carried it (bdsplanet posts after our 06:50 run)
    import glob, os
    used = set()
    for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(path)), "20*.json")):
        if os.path.abspath(f) == os.path.abspath(path):
            continue
        try:
            v = (json.load(open(f, encoding="utf-8")).get("digest_via") or {}).get("date")
            if v:
                used.add(v)
        except Exception:
            pass
    fresh = bool(b.get("date")) and b.get("date") not in used
    for s in (b.get("sections", []) if fresh else []):
        c = bdsp_cat(s["section"])
        if not c:
            continue
        for it in s["items"]:
            if c in ("Development", "Macro", "Global") and any(k in it["title"] for k in HOUSING + ("주택", "임대료 동결", "세대 조성", "월세", "신도시", "모아타운", "조합설립")):
                continue
            if c in ("Development", "Global") and "데이터센터" in it["title"] and "위험" not in it["title"]:
                c2 = "Data Center" if c == "Development" else c
            else:
                c2 = c
            if it["url"] in seen:
                continue
            seen.add(it["url"])
            cats[c2].append({"title": it["title"], "media": it["media"], "url": it["url"]})
    d["digest"] = [{"tag": c, "name": n, "icon": ic, "items": cats[c]} for c, n, ic in ORDER if cats[c]]
    d["digest_via"] = ({"name": "부동산플래닛 간추린 뉴스", "date": b.get("date", ""),
                        "url": "https://inside.bdsplanet.com/news"} if fresh else None)
    if not fresh:
        print("bdsplanet edition", b.get("date"), "already used - curated headlines skipped")
    json.dump(d, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print({x["tag"]: len(x["items"]) for x in d["digest"]})


if __name__ == "__main__":
    main()
