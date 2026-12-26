"""Collects each channel's newest videos into new.js. Runs daily on GitHub, free."""
import json, re, datetime, urllib.request, xml.etree.ElementTree as ET
NS = {'a': 'http://www.w3.org/2005/Atom', 'y': 'http://www.youtube.com/xml/schemas/2015'}
# titles that should never reach children
BLOCK = re.compile(r'kill|blood|horror|gun|prank|kiss|girlfriend|boyfriend|challenge eating|mukbang|giveaway|buy now|merch|unboxing|\bAD\b|sponsored|fight|\bdie[sd]?\b|\bdead\b|live\b|🔴|world tv premiere|sony ?liv|chudail|चुड़ैल|sasura+l|rom-?com|india vs pak|starts tonight', re.I)
def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'en', 'Cookie': 'SOCS=CAI'})
    return urllib.request.urlopen(req, timeout=30).read()
try:
    old = json.loads(open('new.js', encoding='utf-8').read().split('=', 1)[1].strip().rstrip(';'))
except Exception:
    old = []
keep = {h.lstrip('@') for h, _, _ in json.load(open('channels.json'))}
found = {v[0]: v for v in old if len(v) > 6 and v[6] in keep}
for handle, cat, lang in json.load(open('channels.json')):
    try:
        page = get(f'https://www.youtube.com/{handle}').decode('utf-8', 'ignore')
        cid = re.search(r'<link rel="canonical" href="https://www\.youtube\.com/channel/(UC[\w-]{22})"', page).group(1)
        feed = ET.fromstring(get(f'https://www.youtube.com/feeds/videos.xml?channel_id={cid}'))
        n = 0
        for e in feed.findall('a:entry', NS):
            vid = e.find('y:videoId', NS).text
            title = e.find('a:title', NS).text or ''
            date = e.find('a:published', NS).text[:10]
            link = e.find('a:link', NS).get('href', '')
            if BLOCK.search(title):
                continue
            shape = 'v' if '/shorts/' in link or '#shorts' in title.lower() else 'h'
            found[vid] = [vid, cat, shape, lang, date, title[:100], handle.lstrip('@')]; n += 1
        subs = re.search(r'"([\d.]+[KMB]?) subscribers"', page)
        print('OK  ', handle, '|', feed.find('a:title', NS).text, '|', n, '|', subs.group(1) if subs else '?')
    except Exception as err:
        print('SKIP', handle, type(err).__name__)
limit = (datetime.date.today() - datetime.timedelta(days=120)).isoformat()
rows = sorted((v for v in found.values() if v[4] >= limit), key=lambda v: v[4], reverse=True)[:2000]
open('new.js', 'w', encoding='utf-8').write('const NEWVIDEOS=' + json.dumps(rows) + ';\n')
print('total', len(rows))

# Live streams running now on the same children's channels.
BAD = re.compile(r'kill|blood|horror|scary|zombie|gun|prank|kiss|girlfriend|boyfriend|mukbang|giveaway', re.I)
live = []
for handle, cat, lang in json.load(open('channels.json')):
    try:
        page = get(f'https://www.youtube.com/{handle}/live').decode('utf-8', 'ignore')
        m = re.search(r'<link rel="canonical" href="https://www\.youtube\.com/watch\?v=([\w-]{11})"', page)
        # GitHub's runners get a sign-in check on watch pages, so fall back to the current video id
        if not m or '"isLiveNow":true' not in page:
            m = re.search(r'"currentVideoEndpoint":.{0,600}?"videoId":"([\w-]{11})"', page, re.S)
            if not m or not re.search(r'"videoViewCountRenderer":\{.{0,400}?"isLive":true', page, re.S):
                continue
        title = re.search(r'<title>(.*?)</title>', page, re.S)
        if title and BAD.search(title.group(1)):
            continue
        info = json.loads(get(f'https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v={m.group(1)}'))
        if BAD.search(info['title']):
            continue
        live.append([m.group(1), info['author_name'], lang, cat])
        print('LIVE', handle, '|', info['author_name'], '|', info['title'][:90])
    except Exception as err:
        print('NOLIVE', handle, type(err).__name__)
open('live.js', 'w', encoding='utf-8').write('const LIVE=' + json.dumps(live) + ';\n')
print('live', len(live))
