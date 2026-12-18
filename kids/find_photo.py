#!/usr/bin/env python3
"""Find free-license real photos on Wikimedia Commons.

Usage: python3 kids/find_photo.py "squirrel acorn" [more search terms...]
Prints candidates (featured/quality first) as JSON lines ready for the lesson "photos" field:
  {"url": <1200px thumb>, "page": <commons page>, "credit": <author>, "license": <license>, "title": ...}
Save one (resized to 1200px, into the repo):  python3 kids/find_photo.py --save <commons page url> kids/photos/<name>.jpg
Only CC0 / Public domain / CC BY / CC BY-SA photos (jpg/png) are listed.
"""
import json, re, sys, time, urllib.error, urllib.parse, urllib.request, html

API = "https://commons.wikimedia.org/w/api.php"
HDR = {"User-Agent": "KidsReadingBot/1.0 (https://github.com/sky88es/mlp-shadowing)"}


def get(url):
    """GET with backoff: Commons often answers 429 to bursts (honour its Retry-After)."""
    for attempt in range(8):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=HDR), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or attempt == 7:
                raise
            ra = e.headers.get("Retry-After", "")
            time.sleep(min(120, max(5, int(ra) + 2 if ra.isdigit() else 5 * 2 ** attempt)))


def api(params):
    """Commons API call; retries when search is 'too busy' (that error comes back as HTTP 200 JSON)."""
    for attempt in range(6):
        data = json.loads(get(API + "?" + urllib.parse.urlencode(params)))
        err = data.get("error", {}).get("code", "")
        if not err:
            return data
        if "busy" not in err and "ratelimit" not in err and "maxlag" not in err:
            raise RuntimeError(f"Commons API error: {err}")
        time.sleep(10 * (attempt + 1))
    raise RuntimeError(f"Commons API still busy: {err}")


OK = re.compile(r"^(CC0|Public domain|PD|CC BY(-SA)? [0-9.]+)", re.I)


def search(q, n=20):
    params = {"action": "query", "format": "json", "generator": "search", "gsrnamespace": 6,
              "gsrlimit": n, "gsrsearch": q + " filetype:bitmap", "prop": "imageinfo",
              "iiprop": "url|extmetadata|size|mime", "iiurlwidth": 1200}
    data = api(params)
    out = []
    for p in data.get("query", {}).get("pages", {}).values():
        ii = p["imageinfo"][0]
        m = ii.get("extmetadata", {})
        g = lambda k: html.unescape(re.sub(r"<[^>]+>", "", m.get(k, {}).get("value", ""))).strip()
        lic = g("LicenseShortName")
        if ii.get("mime") not in ("image/jpeg", "image/png") or not OK.match(lic) or ii["width"] < 900:
            continue
        rank = ("featured" in g("Assessments")) * 2 + ("quality" in g("Assessments"))
        out.append((rank, {"title": p["title"][5:], "url": ii.get("thumburl", ii["url"]), "page": ii["descriptionurl"],
                           "credit": g("Artist")[:80] or "Unknown", "license": lic,
                           "size": f'{ii["width"]}x{ii["height"]}', "desc": g("ImageDescription")[:120]}))
    return [o for _, o in sorted(out, key=lambda x: -x[0])]


def save(page_url, out_path, width=960, keep=1000):  # 960 = a standard thumb size (others get HTTP 429)
    """Download a Commons file (by its page URL) resized to `width`, print the photo JSON for the lesson."""
    title = urllib.parse.unquote(page_url.rsplit("/File:", 1)[1]).replace("_", " ")
    params = {"action": "query", "format": "json", "titles": "File:" + title, "prop": "imageinfo",
              "iiprop": "url|extmetadata|size", "iiurlwidth": width}
    p = next(iter(api(params)["query"]["pages"].values()))
    ii = p["imageinfo"][0]; m = ii["extmetadata"]
    g = lambda k: html.unescape(re.sub(r"<[^>]+>", "", m.get(k, {}).get("value", ""))).strip()
    url = ii["thumburl"].split("?")[0]
    if "/thumb/" not in url:  # small original: Commons rate-limits originals, so ask for a standard thumb size
        std = max([w for w in (120, 250, 330, 500, 960) if w < ii["width"]] or [120])
        name = url.rsplit("/", 1)[1]
        url = url.replace("/commons/", "/commons/thumb/", 1) + f"/{std}px-{name}"
    data = get(url)
    from io import BytesIO
    from PIL import Image
    im = Image.open(BytesIO(data)).convert("RGB")
    if im.width > keep:  # keep files small: the email (with PDF) must stay under ~3 MB
        im = im.resize((keep, round(im.height * keep / im.width)))
    im.save(out_path, "JPEG", quality=78, optimize=True, progressive=True)
    rec = {"credit": g("Artist")[:80] or "Unknown", "license": g("LicenseShortName"), "page": ii["descriptionurl"]}
    src = out_path.split("kids/", 1)[-1]
    import os
    cpath = os.path.join(os.path.dirname(os.path.abspath(__file__)), "photos", "credits.json")
    credits = json.load(open(cpath)) if os.path.exists(cpath) else {}
    credits[src] = rec
    json.dump(credits, open(cpath, "w"), ensure_ascii=False, indent=1)
    print(json.dumps({"src": src, **rec}, ensure_ascii=False))


if __name__ == "__main__":
    if sys.argv[1] == "--save":
        save(sys.argv[2], sys.argv[3]); sys.exit()
    for q in sys.argv[1:]:
        print(f"# {q}")
        for o in search(q)[:8]:
            print(json.dumps(o, ensure_ascii=False))
