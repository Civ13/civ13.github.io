"""Validate built architecture routes, local links, preserved downloads and diagram safety."""
import argparse
import hashlib
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import zipfile
import xml.etree.ElementTree as ET

PIN = '350c19b05679722ba0acab6c15bea48ee1a0d7a7'
DEC14_PIN = 'c03394dcc22ab0f8d19a013fe5d58efa4d6c4135'
OLD_PIN = '5bf351248de6050876fe5b53f91209a970cc5668'
API_REF_URL = 'https://civ13.github.io/Civ13/'
ROUTES = ('', 'diagrams', 'audit', 'runtime', 'persistence', 'coverage', 'validation')
SNAPSHOTS = {
    'public/architecture/2026-10-20': {
        'downloads': {
            'Civ13-architecture-UML-atlas.pdf': '78c375999da1a1fffe40f7c3f9eefdba5b596d2598ab7c9475d2524f8bc3abf7',
            'Civ13-architecture-audit-evidence.zip': '35ca1c1c6fd062914fb6eb41dc218848b057e574713bc0a01aebbc9c3975df84',
        },
        'reports': (),
    },
    'public/architecture/2026-12-14': {
        'downloads': {
            'Civ13-architecture-UML-atlas.pdf': '95f038e0c6e1169f68b4ef2a878a60c307c33e13a67a3df77c3530b4520aeee3',
            'Civ13-architecture-audit-evidence.zip': '55f920518091b6e3ca5ac419253c0ce47384bb487d5eed046b1686c635807f28',
        },
        'reports': ('AUDIT.md', 'runtime/report.md', 'persistence-services/report.md'),
    },
    'public/architecture/2026-12-29': {
        'downloads': {
            'Civ13-architecture-UML-atlas.pdf': 'ce5214067b673afc68ded6069935c48e9653e658b0d426e56496788874d60024',
            'Civ13-architecture-audit-evidence.zip': 'c50367cdfd1d57a9c371994b530eb349f4a034c74b04feb0010cf3f259cfe379',
        },
        'reports': ('AUDIT.md', 'runtime/report.md', 'persistence-services/report.md'),
    },
}

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []
        self.image_errors = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        for key in ('href', 'src'):
            if a.get(key): self.urls.append(a[key])
        if tag == 'img' and '/architecture/' in a.get('src', ''):
            if not a.get('alt'): self.image_errors.append('diagram lacks alt text')
            if 'architecture-diagram' not in a.get('class', '').split(): self.image_errors.append('diagram lacks responsive sizing class')
            if 'height: auto' not in a.get('style', ''): self.image_errors.append('diagram lacks cache-safe aspect-ratio fallback')
            if not a.get('width') or not a.get('height'): self.image_errors.append('diagram lacks dimensions')

def check(root):
    checked = 0
    for slug in ROUTES:
        route = 'architecture/' + (slug + '/' if slug else '')
        page = root / route / 'index.html'
        text = page.read_text(encoding='utf-8')
        assert '{{' not in text, str(page) + ': unrendered Liquid'
        assert PIN in text or DEC14_PIN in text or OLD_PIN in text, str(page) + ': source pin absent'
        assert 'Architecture' in text or 'architecture' in text, str(page) + ': content absent'
        assert API_REF_URL in text, str(page) + ': link to API reference guide absent'
        parser = Links(); parser.feed(text)
        assert not parser.image_errors, parser.image_errors
        for href in parser.urls:
            parts = urlsplit(href)
            if parts.scheme or parts.netloc or not parts.path: continue
            path = unquote(parts.path)
            candidate = root / path.lstrip('/') if path.startswith('/') else page.parent / path
            if path.endswith('/'): candidate = candidate / 'index.html'
            assert candidate.exists(), f'{page}: broken local link {href}'
            checked += 1
    home = (root / 'architecture/index.html').read_text(encoding='utf-8')
    assert 'not an exhaustive enumeration' in home
    assert 'No gameplay runtime or live server was tested' in home
    index_html = (root / 'index.html').read_text(encoding='utf-8')
    assert 'UML Atlas' in index_html, 'atlas absent from main navigation'
    assert API_REF_URL in index_html, 'API reference absent from main navigation'
    svgs = []
    pinned_downloads = 0
    for asset_rel, spec in SNAPSHOTS.items():
        asset_dir = root / asset_rel
        for name, digest in spec['downloads'].items():
            data = (asset_dir / name).read_bytes()
            assert hashlib.sha256(data).hexdigest() == digest, f'{asset_rel}/{name}: pinned download changed'
            pinned_downloads += 1
        assert (asset_dir / 'Civ13-architecture-UML-atlas.pdf').read_bytes().startswith(b'%PDF-')
        with zipfile.ZipFile(asset_dir / 'Civ13-architecture-audit-evidence.zip') as bundle:
            assert bundle.testzip() is None
            assert 'inventory/call-sites.csv' in bundle.namelist()
            assert 'README.md' in bundle.namelist()
            for report in spec['reports']:
                assert report in bundle.namelist(), f'{asset_rel}: {report} absent from ZIP'
        assert not (asset_dir / 'inventory/call-sites.csv').exists(), f'{asset_rel}: large raw table should stay in ZIP'
        # Legacy Pages enables optional-front-matter/title plugins beyond plain Jekyll.
        # Raw report Markdown must remain in the ZIP, not become extra page-layout nav entries.
        assert not list(asset_dir.rglob('*.md')), f'{asset_rel}: raw Markdown must remain in ZIP only'
        assert not list(asset_dir.rglob('*.html')), f'{asset_rel}: asset directory must not generate extra Pages documents'
        folder_svgs = list(asset_dir.rglob('*.svg'))
        assert len(folder_svgs) == 20, f'{asset_rel}: expected 18 UML and 2 graph views, found {len(folder_svgs)}'
        svgs.extend(folder_svgs)
    for path in svgs:
        svg = ET.parse(path)
        for element in svg.iter():
            assert element.tag.split('}')[-1] not in ('script', 'foreignObject'), str(path) + ': active SVG'
            assert not any(k.lower().startswith('on') for k in element.attrib), str(path) + ': event handler'
    print(f'Architecture atlas passed: {len(ROUTES)} routes, {checked} local references, {len(svgs)} SVGs, {pinned_downloads} checksum-pinned downloads')

if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('root', type=Path)
    check(args.parse_args().root)
