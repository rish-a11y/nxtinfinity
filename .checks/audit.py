"""Check the exact Pages HTML, crawl links, and exercise responsive navigation."""
import json
import re
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urljoin, urlsplit, unquote
from xml.etree import ElementTree

from html5lib import HTMLParser
from playwright.sync_api import sync_playwright

site, preview = map(Path, sys.argv[1:])
origin = "https://nxtinfinity.com"
paths = {"/" + str(p.relative_to(site))[:-10] for p in site.rglob("index.html")}
assert len(paths) == 13
eligible = paths - {"/privacy/", "/terms/"}
assert (site / "CNAME").read_text().strip() == "nxtinfinity.com"
assert (site / "robots.txt").read_text().splitlines() == [
    "User-agent: *", "Allow: /", "", "Sitemap: " + origin + "/sitemap.xml"]
sitemap = ElementTree.parse(site / "sitemap.xml")
locations = [el.text for el in sitemap.iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
assert sorted(locations) == sorted(origin + path for path in eligible)
assert not (preview / "CNAME").exists() and not (preview / "sitemap.xml").exists()
assert "Sitemap:" not in (preview / "robots.txt").read_text()
for path in paths:
    assert 'name="robots" content="noindex, nofollow"' in (preview / path[1:] / "index.html").read_text()

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(site)))
Thread(target=server.serve_forever, daemon=True).start()
local = f"http://127.0.0.1:{server.server_port}"
titles, descriptions, links, errors = set(), set(), {}, []
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome", headless=True)
    page = browser.new_page()
    page.add_init_script("""window.events = [];
        document.addEventListener('nxt:enquiry', e => window.events.push(e.detail));
        document.addEventListener('click', e => {
            if (e.target.closest('a[href^="mailto:"]')) e.preventDefault();
        });""")
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    for path in sorted(paths):
        url = origin + path
        res = page.goto(local + path)
        assert res.status == 200 and res.url == local + path, path
        html = res.text()
        HTMLParser(strict=True).parse(html)
        assert not re.search(r'[$£€₹]\s*\d|tier-price|data-market-price|519 products|1,501|500\+', html, re.I)
        assert page.locator("h1").count() == 1 and page.text_content("h1") in html
        assert page.locator("title").count() == 1
        assert page.locator('link[rel="canonical"]').get_attribute("href") == url
        def meta(key):
            return page.locator(f'meta[name="{key}"],meta[property="{key}"]').get_attribute("content")
        assert meta("robots").split(",")[0] == ("index" if path in eligible else "noindex")
        assert page.title() == meta("og:title") == meta("twitter:title")
        assert meta("description") == meta("og:description") == meta("twitter:description")
        assert meta("og:url") == url and meta("og:image:alt") == meta("twitter:image:alt")
        assert meta("og:image") == meta("twitter:image") == origin + "/editorial/hero.webp"
        assert page.request.get(local + "/editorial/hero.webp").status == 200
        assert meta("og:image:width") == "1672" and meta("og:image:height") == "941"
        titles.add(page.title())
        descriptions.add(meta("description"))
        schema = json.loads(page.locator('script[type="application/ld+json"]').text_content())
        assert schema["@context"] == "https://schema.org"
        nodes = {n["@type"]: n for n in schema["@graph"]}
        assert len(nodes) == len(schema["@graph"])
        org = nodes["Organization"]
        web = nodes["WebPage"]
        assert org["name"] == "NXT Infinity" and org["url"] == origin + "/"
        assert nodes["WebSite"]["publisher"]["@id"] == org["@id"]
        assert web["url"] == url and web["name"] == page.text_content("h1")
        assert web["isPartOf"]["@id"] == nodes["WebSite"]["@id"]
        assert ("Service" in nodes) == (path == "/assessment/" or path.startswith("/partnerships/") and path.count("/") == 3)
        if "Service" in nodes:
            service = nodes["Service"]
            assert service["provider"]["@id"] == org["@id"] and service["url"] == url
            assert service["description"] == page.locator(".page-intro-copy p").text_content()
            assert web["mainEntity"]["@id"] == service["@id"]
        if path != "/":
            trail = nodes["BreadcrumbList"]["itemListElement"]
            assert [c["position"] for c in trail] == list(range(1, len(trail)+1))
            assert trail[-1]["item"] == url and all(c["item"] in [origin+p for p in paths] for c in trail)
            assert [c["name"] for c in trail] == page.locator('.crumbs a, .crumbs [aria-current]').all_text_contents()
        ids = page.locator("[id]").evaluate_all("els => els.map(el => el.id)")
        assert len(ids) == len(set(ids))
        links[path] = set()
        for a in page.locator("a").all():
            href = a.get_attribute("href")
            assert href and href in html
            target = urlsplit(urljoin(url, href))
            if target.netloc == "nxtinfinity.com":
                assert target.path in paths, (path, href)
                links[path].add(target.path)
                if target.fragment:
                    assert f'id="{target.fragment}"' in (site / target.path[1:] / "index.html").read_text()
        if path in ("/", "/assessment/"):
            mail = unquote(page.locator("a[data-enquiry]").get_attribute("href"))
            assert mail == "mailto:rishabmano@gmail.com?subject=NXT Infinity " + ("enquiry" if path == "/" else "Commerce Assessment")
        for img in page.locator("img").all():
            img.evaluate("img => { img.loading = 'eager'; return img.decode(); }")
            assert img.get_attribute("alt") is not None
            assert img.evaluate("img => img.naturalWidth === +img.getAttribute('width') && img.naturalHeight === +img.getAttribute('height')"), path
    assert len(titles) == len(descriptions) == len(paths)
    assert eligible <= links["/"]
    assert all("/" in links[p] for p in paths)
    for path in eligible:
        if path.startswith("/experience/") and path.count("/") == 3:
            assert "/assessment/" in links[path]
    print("PASS: metadata, schema relationships, sitemap, URLs, fragments, preview exclusions and enquiry destinations")
    page.add_init_script("""window.shiftScore = 0;
        new PerformanceObserver(l => {for (let e of l.getEntries()) if(!e.hadRecentInput) window.shiftScore += e.value})
          .observe({type:'layout-shift', buffered:true});""")
    for width, height in [(390,844), (1440,900), (320,740), (768,1024)]:
        page.set_viewport_size({"width":width, "height":height})
        shifts = []
        for path in sorted(paths):
            page.goto(local + path)
            page.evaluate("() => document.fonts.ready")
            page.evaluate("() => new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))")
            overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
            assert overflow <= 1, (width, path, overflow)
            shifts.append(page.evaluate("window.shiftScore"))
            if width in (390, 1440) and path in ["/", "/assessment/", "/experience/questyme/", "/partnerships/partnership/"]:
                page.screenshot(path=f"review/{width}-{path.strip('/').replace('/', '-') or 'home'}.jpg", quality=75)
        print("viewport", width, "all routes fit, largest initial layout shift sum", max(shifts))
        if width == 390:
            page.goto(local + "/")
            page.locator(".menu-toggle").click()
            assert page.locator("#site-nav").is_visible()
            page.keyboard.press("Escape")
            assert page.locator(".menu-toggle").get_attribute("aria-expanded") == "false"
            page.locator(".menu-toggle").click()
            page.locator('#site-nav a[href="#partnerships"]').click()
            page.locator('a[href="partnerships/partnership/"]').click()
            page.locator('.page-intro a[href="../../assessment/"]').click()
            page.locator('a[href="#request"]').click()
            assert page.url.endswith("/assessment/#request")
            assert page.locator("a[data-enquiry]").is_visible()
            page.locator("a[data-enquiry]").click()
            assert page.evaluate("window.events") == [
                {"action": a, "intent": "assessment", "path": "/assessment/"} for a in ["cta_click", "mailto_click"]]
            page.goto(local + "/")
            page.locator('a.work-card-link[href="experience/questyme/"]').click()
            assert page.url.endswith("/experience/questyme/")
    page.goto(local + "/")
    page.locator('a[href="#connect"].button').click()
    assert page.url.endswith("/#connect")
    assert page.locator('a[data-enquiry="general"]').is_visible()
    page.locator('a[data-enquiry="general"]').click()
    assert page.evaluate("window.events") == [
        {"action": a, "intent": "general", "path": "/"} for a in ["cta_click", "mailto_click"]]
    assert not errors, errors
    print("PASS: mobile menu, navigation, assessment request and case links, no failed browser responses")
    browser.close()
server.shutdown()
