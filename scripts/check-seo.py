"""Run after a production export, using Python 3 standard library."""
from html.parser import HTMLParser
from pathlib import Path
import json
from urllib.parse import urljoin, urlsplit
import xml.etree.ElementTree as ET

base = "https://leohelp.ru"
root = Path(".next-pages")
urls = [e.text for e in ET.parse(root/"sitemap.xml").iterfind(".//{*}loc")]
assert len(set(urls)) == len(urls) and base+"/" in urls
assert base+"/sitemap.xml" in (root/"robots.txt").read_text()
class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = []
        self.content = {}
        self.mode = ""
        self.feed(path.read_text(encoding="utf-8"))
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        self.tags.append((tag,d))
        if tag in ("title","h1") or (tag=="script" and d.get("type")=="application/ld+json"):
            self.mode = tag
            self.content.setdefault(tag,[]).append("")
    def handle_endtag(self,tag):
        if tag == self.mode:
            self.mode = ""
    def handle_data(self,data):
        if self.mode:
            self.content[self.mode][-1] += data
    def select(self,element,**attrs):
        return [d for tag,d in self.tags if tag==element and attrs.items()<=d.items()]

pages={}
for url in urls:
    assert url.startswith(base+"/") and url.endswith("/"),url
    p=Page(root/url[len(base)+1:]/"index.html")
    pages[url]=p
    assert len(p.select("h1"))==len(p.select("title"))==1,url
    assert [d.get("href") for d in p.select("link",rel="canonical")]==[url],url
    assert [d.get("content") for d in p.select("meta",property="og:url")]==[url],url
    assert not any("noindex" in d["content"] for d in p.select("meta",name="robots")),url
    assert len(p.select("meta",name="description"))==1,url
    for data in p.content["script"]:
        assert json.loads(data)["@context"]=="https://schema.org"
for field in ("title","h1","description"):
    values=[(p.select("meta",name=field)[0]["content"] if field=="description" else p.content[field][0]).strip() for p in pages.values()]
    assert all(values) and len(set(values))==len(values),field
seen=set()
todo=[base+"/"]
while todo:
    url=todo.pop()
    if url in seen:continue
    seen.add(url)
    p=pages[url]
    for a in p.select("a"):
        u=urlsplit(urljoin(url,a.get("href","")))
        if u.hostname!="leohelp.ru":continue
        target=base+u.path
        assert target in pages,(url,target)
        if u.fragment:assert any(d.get("id")==u.fragment for _,d in pages[target].tags),(url,u.fragment)
        todo.append(target)
    for tag,d in p.tags:
        src=d.get("src") or d.get("srcset") or (d.get("href") if tag=="link" else "") or ""
        if src.startswith("/") and "," not in src:
            assert (root/urlsplit(src).path[1:]).is_file(),(url,src)
assert seen==set(urls),set(urls)-seen
print(f"OK: {len(seen)} reachable pages, titles, descriptions, H1, canonical, OG, JSON-LD, links and static resources")
