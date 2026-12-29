"""Offline route contract; never opens a browser, game or network connection."""
from html.parser import HTMLParser
from pathlib import Path
import sys
import unittest

ROOT = Path(sys.argv.pop(1)) if len(sys.argv) > 1 and not sys.argv[1].startswith("-") else Path(__file__).resolve().parents[1]
TARGET = "byond://play.valzargaming.com:1714"
HOSTED_JOIN_PAGES = {
    "fortress/index.html": ("byond://play.valzargaming.com:2001", [":2002", ":2003", ":2004", ":2005", ":2006", ":2007", ":2011"]),
    "hotel/index.html": ("byond://play.valzargaming.com:2021", [":2031"]),
    "outbreak/index.html": ("byond://play.valzargaming.com:1921", [":1931"]),
    "deep-crew/index.html": ("byond://play.valzargaming.com:1941", [":1951"]),
    "kepler-station/index.html": ("byond://play.valzargaming.com:1925", [":1935"]),
    "sol-zero/index.html": ("byond://play.valzargaming.com:2041", [":2051"]),
}

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.refresh, self.scripts = [], [], []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a": self.links.append(attrs.get("href"))
        if tag == "meta" and attrs.get("http-equiv", "").lower() == "refresh":
            self.refresh.append(attrs.get("content"))
        if tag == "script": self.scripts.append(attrs)

class JoinContract(unittest.TestCase):
    def test_gateway_and_fallback(self):
        html = (ROOT / "persistence/index.html").read_text()
        page = Page()
        page.feed(html)
        self.assertEqual(page.refresh, ["0; url=" + TARGET])
        self.assertEqual([url for url in page.links if url and url.startswith("byond:")], [TARGET])
        self.assertIn("<code>" + TARGET + "</code>", html)
        self.assertNotIn(":1715", html)
        self.assertEqual(page.scripts, [])
        self.assertIn("not a live status check", html)
        self.assertIn("do not join a linked region directly", html)
        self.assertIn("wake-and-join", html)

    def test_hosted_game_join_pages(self):
        for rel_path, (target, forbidden_ports) in HOSTED_JOIN_PAGES.items():
            with self.subTest(page=rel_path):
                html = (ROOT / rel_path).read_text(encoding="utf-8")
                page = Page()
                page.feed(html)
                self.assertEqual(page.refresh, ["0; url=" + target])
                self.assertEqual([url for url in page.links if url and url.startswith("byond:")], [target])
                self.assertIn("<code>" + target + "</code>", html)
                for bad in forbidden_ports:
                    self.assertNotIn(bad, html)
                self.assertEqual(page.scripts, [])
                self.assertIn("not a live status check", html)

if __name__ == "__main__":
    unittest.main()
