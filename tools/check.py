"""Validate the static school edition using only the standard library."""
from html.parser import HTMLParser
import json
from pathlib import Path
import posixpath
import re
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.ids = [], set()
    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        if 'id' in attrs:
            if attrs['id'] in self.ids:
                raise ValueError('Duplicate id ' + attrs['id'])
            self.ids.add(attrs['id'])
        for attr in ('src','href','poster','action'):
            if attr in attrs:
                self.links.append((tag,attr,attrs[attr]))
        if tag in ('iframe','object','embed') or any(k.startswith('on') for k in attrs):
            raise ValueError('Unexpected active content')

def verify(folder):
    actual = {path.relative_to(folder).as_posix() for path in folder.rglob('*')
              if path.is_file() and '.git' not in path.parts}
    pages={}
    for name in actual:
        if name.endswith('.html'):
            page=Page()
            html=(folder/name).read_text()
            page.feed(html)
            pages[name]=page
    targets = {name: page.ids for name, page in pages.items()}
    for name in ('assets/illustrations.svg', 'assets/icons.svg'):
        source = (folder / name).read_text()
        tree = ElementTree.fromstring(source)
        ids = [el.attrib['id'] for el in tree.iter() if 'id' in el.attrib]
        if len(ids) != len(set(ids)):
            raise ValueError(f'Duplicate SVG id in {name}')
        targets[name] = set(ids)
        for ref in re.findall(r'(?:href="#|url\(#)([\w-]+)', source):
            if ref not in targets[name]:
                raise ValueError(f'Missing definition in {name}: #{ref}')
    def link(name,tag,attr,ref):
        url=urlsplit(ref)
        if url.scheme or url.netloc:
            if tag=='a' and attr=='href' and url.scheme in ('https','mailto'):
                return
            raise ValueError(f'Non-local asset or unsupported URL: {name} -> {ref}')
        if ref.startswith(('/','\\')) or '\\' in ref:
            raise ValueError(f'Non-relative reference: {name} -> {ref}')
        target=posixpath.normpath(posixpath.join(posixpath.dirname(name),unquote(url.path))) if url.path else name
        if url.path.endswith('/'):
            target=posixpath.join(target,'index.html')
        if target not in actual or (url.fragment and target in targets and unquote(url.fragment) not in targets[target]):
            raise ValueError(f'Missing destination: {name} -> {ref}')
    for name,page in pages.items():
        for tag,attr,ref in page.links:
            link(name,tag,attr,ref)
    # Search results are assembled in the browser, outside the HTML parser above.
    catalog = (folder / 'assets/catalog.js').read_text().partition('const impactCatalog = ')[2]
    records = json.loads(catalog.strip().rstrip(';'))
    seen = set()
    for site, kind, title, summary, ref, terms in records:
        if (site, ref) in seen or not title or site not in (0, 1, 2):
            raise ValueError(f'Invalid search entry: {title} -> {ref}')
        if not re.fullmatch(r'[a-zA-Z0-9_./#-]+', ref) or ref.startswith('/') or '..' in ref:
            raise ValueError(f'Invalid search path: {ref}')
        seen.add((site, ref))
        if site == 0:
            link('index.html', 'a', 'href', ref)
    for name in actual:
        if name.endswith('.css'):
            css=(folder/name).read_text()
            if '@import' in css:
                raise ValueError('Use explicit, local stylesheets')
            for ref in re.findall(r'url\(\s*["\']?([^"\')]+)["\']?\s*\)',css):
                link(name,'style','src',ref)

    for key in ('pricing', 'payment', 'intro', 'missed', 'bakery', 'model', 'divisions'):
        link('index.html', 'a', 'href', '#' + key)
    print(f'Checked {len(pages)} pages and {len(records)} search entries.')


if __name__ == '__main__':
    verify(ROOT)
