"""Collects newest children's videos through the official YouTube Data API. Does nothing until the key is saved."""
import json, os, re, datetime, urllib.request, urllib.parse, urllib.error
KEY = os.environ.get('YT_API_KEY', '').strip()
if not KEY:
    print('Paused: no YT_API_KEY secret yet. Nothing fetched, nothing changed.'); raise SystemExit(0)
BLOCK = re.compile(r'kill|blood|horror|gun|prank|kiss|girlfriend|boyfriend|mukbang|giveaway|buy now|merch|unboxing|\bAD\b|sponsored|fight|\bdie[sd]?\b|\bdead\b|world tv premiere|sony ?liv|chudail|चुड़ैल|sasura+l|rom-?com|india vs pak|starts tonight', re.I)

def api(path, **q):
    url = f'https://www.googleapis.com/youtube/v3/{path}?' + urllib.parse.urlencode(q)
    req = urllib.request.Request(url, headers={'X-goog-api-key': KEY})   # key never goes in the address or the log
    return json.load(urllib.request.urlopen(req, timeout=30))

def load(name):
    try:
        return json.loads(open(name, encoding='utf-8').read().split('=', 1)[1].strip().rstrip(';'))
    except Exception:
        return []

channels = json.load(open('channels.json'))
ids = {}        # video id -> (handle, category, language)
for handle, cat, lang in channels:
    try:
        if handle.startswith('@'):
            q = {'forHandle': handle}
        elif handle.startswith('user/'):
            q = {'forUsername': handle[5:]}
        else:
            q = {'id': handle.split('/')[-1]}
        item = api('channels', part='snippet,contentDetails', **q)['items'][0]
        uploads = item['contentDetails']['relatedPlaylists']['uploads']
        items = api('playlistItems', part='contentDetails', playlistId=uploads, maxResults=20)['items']
        for i in items:
            ids[i['contentDetails']['videoId']] = (handle, cat, lang)
        print('OK  ', handle, '|', item['snippet']['title'], '|', len(items))
    except (urllib.error.HTTPError, KeyError, IndexError) as err:
        print('SKIP', handle, getattr(err, 'code', type(err).__name__))

old_live = load('live.js')
want = list(dict.fromkeys(list(ids) + [v[0] for v in old_live]))
info = {}
for i in range(0, len(want), 50):
    for v in api('videos', part='snippet,status', id=','.join(want[i:i + 50]))['items']:
        info[v['id']] = v

names = {h.lstrip('@') for h, _, _ in channels}
found = {v[0]: v for v in load('new.js') if len(v) > 6 and v[6] in names}
live = {}
for vid, v in info.items():
    title, st = v['snippet']['title'], v['status']
    if not st.get('embeddable', True) or BLOCK.search(title):
        found.pop(vid, None); continue
    if v['snippet'].get('liveBroadcastContent') == 'live':
        was = next((x for x in old_live if x[0] == vid), None)
        handle, cat, lang = ids.get(vid, (None, was[3] if was else 'toon', was[2] if was else 'en'))
        live[vid] = [vid, v['snippet']['channelTitle'], lang, cat]
    elif vid in ids:
        handle, cat, lang = ids[vid]
        shape = 'v' if '#short' in title.lower() else 'h'
        found[vid] = [vid, cat, shape, lang, v['snippet']['publishedAt'][:10], title[:100], handle.lstrip('@'), int(bool(st.get('madeForKids')))]

if not found:
    raise SystemExit('Nothing came back; keeping the old files.')
limit = (datetime.date.today() - datetime.timedelta(days=120)).isoformat()
rows = sorted((v for v in found.values() if v[4] >= limit), key=lambda v: v[4], reverse=True)[:2000]
open('new.js', 'w', encoding='utf-8').write('const NEWVIDEOS=' + json.dumps(rows) + ';\n')
open('live.js', 'w', encoding='utf-8').write('const LIVE=' + json.dumps(list(live.values())) + ';\n')
print('videos', len(rows), '| live', len(live), '| made for kids', sum(1 for r in rows if len(r) > 7 and r[7]))
