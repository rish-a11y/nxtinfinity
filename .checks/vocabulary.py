"""Validate terms against Schema.org's published core vocabulary."""
import json
from pathlib import Path
from urllib.request import urlopen
import re

source = "https://schema.org/version/latest/schemaorg-current-https.jsonld"
with urlopen(source, timeout=30) as stream:
    terms = json.load(stream)["@graph"]
names = {term["@id"].split(":")[-1].split("/")[-1] for term in terms}
assert "Organization" in names

def check(obj):
    if isinstance(obj, list):
        for item in obj:
            check(item)
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k == "@type":
                assert v in names, v
            elif not k.startswith("@"):
                assert k in names, k
            check(v)

for path in Path(".").rglob("index.html"):
    data = re.findall(r'<script type="application/ld\+json">(.*?)</script>', path.read_text(), re.S)
    assert len(data) == 1, path
    check(json.loads(data[0]))
print("PASS: schema.org types and properties")
