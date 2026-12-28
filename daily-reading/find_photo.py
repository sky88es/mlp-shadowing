"""Find openly licensed (CC BY 2.0) colour photos for the Photo Talk page (Open Images validation set).
Usage: python3 daily-reading/find_photo.py '<caption regex>' <out_dir> [count]
Downloads candidates + sheet.jpg (look at it before choosing) + cands.json (id, title, author, url, license, caption).
Photos already used (log.json "photo") are skipped."""
import csv, json, os, re, subprocess, sys, urllib.request
rx, out, n = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 12
os.makedirs(out, exist_ok=True)
G = 'https://storage.googleapis.com/'
def get(url):
    f = os.path.join(out, url.split('/')[-1])
    if not os.path.exists(f): urllib.request.urlretrieve(url, f)
    return open(f, encoding='utf8')
caps = [json.loads(l) for l in get(G + 'localized-narratives/annotations/open_images_validation_captions.jsonl')]
meta = {r['ImageID']: r for r in csv.DictReader(get(G + 'openimages/2018_04/validation/validation-images-with-rotation.csv'))}
used = {x.get('photo') for x in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'log.json')))}
skip = re.compile(r'child|kid|boy|girl|baby|gun|black and white|blur|collage|watermark|painting|edited|military|police', re.I)
res, seen = [], set()
for c in caps:
    i, t = c['image_id'], c['caption']; m = meta.get(i)
    if len(res) >= n: break
    if i in seen or i in used or not m or 'licenses/by/2.0' not in m['License'] or m['Rotation'] not in ('', '0.0'): continue
    if not re.search(rx, t, re.I) or not re.search(r'people|persons?|m[ae]n\b|wom[ae]n', t) or skip.search(t): continue
    f = os.path.join(out, i + '.jpg')
    try: urllib.request.urlretrieve(f'https://open-images-dataset.s3.amazonaws.com/validation/{i}.jpg', f)
    except Exception as e: print('skip', i, e); continue
    seen.add(i); res.append(dict(id=i, file=os.path.abspath(f), title=m['Title'], author=m['Author'], url=m['OriginalLandingURL'], license='CC BY 2.0', caption=t))
json.dump(res, open(os.path.join(out, 'cands.json'), 'w'), ensure_ascii=False, indent=1)
if res: subprocess.run(['montage', '-label', '%t', *[r['file'] for r in res], '-resize', '420x320', '-geometry', '420x320+4+4', '-tile', '4x', os.path.join(out, 'sheet.jpg')], check=True)
for r in res: print(r['id'], '|', r['title'], '|', r['caption'][:140])
