"""Create a clean, private preview by default. Production mirrors the Pages root."""
from pathlib import Path
from shutil import copy2, copytree
from argparse import ArgumentParser

parser = ArgumentParser()
parser.add_argument("destination", type=Path, help="New output directory outside the checkout")
parser.add_argument("--production", action="store_true", help="Include production indexing and domain settings")
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
dest = args.destination.resolve()
if dest.is_relative_to(root):
    parser.error("Build outside the checkout")
dest.mkdir(parents=True, exist_ok=False)
for directory in ["assessment", "experience", "partnerships", "privacy", "terms", "brand", "editorial"]:
    copytree(root / directory, dest / directory)
for asset in ["index.html", "style.css", "site.js", "icon.svg", "architecture.webp", ".nojekyll"]:
    copy2(root / asset, dest / asset)
if args.production:
    for asset in ["CNAME", "robots.txt", "sitemap.xml"]:
        copy2(root / asset, dest / asset)
else:
    import re
    for page in dest.rglob("*.html"):
        source, count = re.subn(r'<meta name="robots" content="[^"]*">',
                                '<meta name="robots" content="noindex, nofollow">', page.read_text())
        if count != 1:
            raise ValueError(f"Missing or duplicate robots directive in {page}")
        page.write_text(source)
    (dest / "robots.txt").write_text("User-agent: *\nAllow: /\n")
