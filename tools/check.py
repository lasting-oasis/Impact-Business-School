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
            body, opening, rest = html.partition('<footer')
            footer, closing, tail = rest.partition('</footer>')
            if not opening or not closing:
                raise ValueError(f'Missing footer in {name}')
            edition = 'es/' if name.startswith('es/') else ''
            for repo, brand in [('New-IBS', 'Solutions'), ('New-IBN', 'Network')]:
                url = f'https://lasting-oasis.github.io/{repo}/{edition}'
                if f'href="{url}"' not in footer:
                    raise ValueError(f'Check footer link to {repo} in {name}')
                if repo in body + tail or 'Impact Business ' + brand in body + tail:
                    raise ValueError(f'Unexpected reference to {repo} outside footer in {name}')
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
    source = (folder / 'assets/curriculum-data.js').read_text().partition('const schoolCurriculum = ')[2]
    curriculum = json.loads(source.strip().rstrip(';'))
    lessons = curriculum['lessons']
    counts = [course['count'] for course in curriculum['courses']]
    if counts != [12] + [6] * 6 or sum(counts) != len(lessons):
        raise ValueError('The course totals do not match the landing page map')
    if sum(row['practice'] for row in lessons) != 452:
        raise ValueError('Check the practice total on the landing page')
    resources = curriculum['resources']
    for path, title in resources:
        link('index.html', 'a', 'href', path)
    for row in lessons:
        if not row['summary'] or not row['code'] or row['words'] <= 0 or row['practice'] <= 0:
            raise ValueError(f"Incomplete lesson: {row['path']}")
        if not row['related'] or any(i < 0 or i >= len(resources) for i in row['related']):
            raise ValueError(f"Check links for {row['path']}")
        link('index.html', 'a', 'href', row['path'] + '#practice')
        records.append(['Lesson', row['title'], row['summary'], row['path'], row['code']])
    tasks = curriculum['tasks']
    if len(tasks) != 6 or not all(tasks) or set().union(*tasks) != set(range(counts[0])):
        raise ValueError('Expected six capstone tasks covering the foundation lessons')
    for n in range(1, len(tasks)+1):
        link('index.html', 'a', 'href', f'academy/capstone/index.html#task-{n}')
    if len(curriculum['paths']) != 7:
        raise ValueError('Check the practical path count on the landing page')
    for route in curriculum['paths']:
        link('index.html', 'a', 'href', route['path'])
        if not route['guides'] or not all(0 <= i < len(resources) and resources[i][0].startswith('academy/guides/')
                                          for i in route['guides']):
            raise ValueError(f"Check guides for {route['title']}")
    for kind in ('Guide', 'Resource'):
        if sum(row[0] == kind for row in records) != 48:
            raise ValueError(f'Check the {kind} total on the landing page')
    seen = set()
    for kind, title, summary, ref, terms in records:
        if ref in seen or not title:
            raise ValueError(f'Invalid search entry: {title} -> {ref}')
        if not re.fullmatch(r'[a-zA-Z0-9_./#-]+', ref) or ref.startswith('/') or '..' in ref:
            raise ValueError(f'Invalid search path: {ref}')
        seen.add(ref)
        link('index.html', 'a', 'href', ref)
    for name in actual:
        if name.endswith('.css'):
            css=(folder/name).read_text()
            if '@import' in css:
                raise ValueError('Use explicit, local stylesheets')
            for ref in re.findall(r'url\(\s*["\']?([^"\')]+)["\']?\s*\)',css):
                link(name,'style','src',ref)

    for key in ('pricing', 'payment', 'intro', 'missed', 'bakery', 'model', 'divisions', 'curriculum'):
        link('index.html', 'a', 'href', '#' + key)
    print(f'Checked {len(pages)} pages and {len(records)} search entries.')


if __name__ == '__main__':
    verify(ROOT)
