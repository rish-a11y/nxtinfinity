"""Inspect the public Pages responses without sending enquiries or cookies."""
import re
from urllib.request import build_opener, HTTPRedirectHandler
from urllib.error import HTTPError, URLError

class Trace(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        print(req.full_url, code, newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)

def probe(url):
    try:
        with build_opener(Trace).open(url, timeout=12) as response:
            body = response.read().decode("utf-8")
            print(response.url, response.status, {k: response.headers.get(k) for k in
                ["Server", "Content-Type", "X-Robots-Tag", "Link", "Cache-Control"]})
            if response.headers.get_content_type() == "text/html":
                print(re.findall(r'<(?:meta name="(?:robots|description)"|link rel="canonical")[^>]*>|<title>.*?</title>|<h1[^>]*>.*?</h1>', body, re.S | re.I))
                print("anchors", body.count("<a "), "schema", body.count("application/ld+json"))
            else:
                print(body[:1800])
    except (HTTPError, URLError, TimeoutError) as error:
        print(url, str(error))

if __name__ == "__main__":
    for path in ["","partnerships/","partnerships/advisory/","partnerships/partnership/","partnerships/ownership/","assessment/","experience/","experience/questyme/","experience/diamonds-by-johar/","experience/seven-yards/","experience/green-molecule/","privacy/","terms/","robots.txt","sitemap.xml","assessment"]:
        probe("https://nxtinfinity.com/" + path)
    probe("http://nxtinfinity.com/")
    probe("https://www.nxtinfinity.com/")
