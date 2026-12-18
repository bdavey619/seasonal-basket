"""Check the rendered almanac, including page assets and chapter order."""
from html.parser import HTMLParser
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

root = Path(sys.argv[1] if len(sys.argv)>1 else 'dist').resolve()
pages = list(root.rglob('index.html'))
links = []

class Scan(HTMLParser):
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        for key in ('href','src'):
            if key in a:
                links.append((page, a[key]))
        if tag == 'img':
            assert 'alt' in a, page
        if 'id' in a:
            assert a['id'] not in ids, (page,a['id'])
            ids.add(a['id'])

for page in pages:
    ids = set()
    html = page.read_text()
    Scan().feed(html)
    if 'id="count"' in html and page != root / 'index.html':
        nav = html.split('<nav aria-label="Chapters">')[1].split('</nav>')[0]
        assert re.findall(r'>([^<>]+)</a>', nav)==['Kitchen','Bar','Garden','Outside','Elsewhere'], page
        assert 'Field guide' in html.split('</header>')[0], page
for css in root.rglob('*.css'):
    links.extend((css,url.strip('"\'')) for url in re.findall(r'url\((.*?)\)', css.read_text()))
count = 0
for page, link in links:
    url = urlsplit(link)
    if url.scheme or url.netloc or not url.path:
        continue
    target = (page.parent/url.path).resolve()
    assert root in target.parents or target == root, (page,link)
    if target.is_dir():
        target /= 'index.html'
    assert target.exists(), (page,link)
    count += 1
print(len(pages),'pages,',count,'local references checked')
