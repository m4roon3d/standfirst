"""Writes collect/ratings.js from a CSV copy of Wikipedia's list of frequently discussed sources (CC BY-SA).
Usage: python3 tools/ratings.py wiki_perennial_sources.csv 2026-10-28
The CSV comes from github.com/Kudusch/wikipedia-perennial-sources (title, domain, wiki_cat)."""
import csv, sys, json, collections
ORDER = {"Generally reliable": "t", "No consensus": "c", "Generally unreliable": "x", "Deprecated": "x", "Blacklisted": "x"}
# Several rows share one site. These follow the row that covers its news.
PICK = {"bloomberg.com": "t", "forbes.com": "c", "nypost.com": "x", "businessinsider.com": "c", "ms.now": "t", "bbc.com": "t", "bbc.co.uk": "t"}
by = collections.defaultdict(set)
for r in csv.DictReader(open(sys.argv[1], encoding="utf-8")):
    q = ORDER.get(r["wiki_cat"].strip())
    if q and "/" not in r["domain"]:
        by[r["domain"].strip().lower()].add(q)
out = {d: ("x" if "x" in q else "c" if "c" in q else "t") for d, q in by.items()}
out.update(PICK)
groups = {k: sorted(d for d, q in out.items() if q == k) for k in "tcx"}
with open("collect/ratings.js", "w", encoding="utf-8") as f:
    f.write("/* Made by tools/ratings.py. Wikipedia editors' list of frequently discussed sources, CC BY-SA 4.0. t reliable, c no consensus, x unreliable or deprecated. */\n")
    f.write(f"export const RATED_ON={json.dumps(sys.argv[2])};\nconst R={json.dumps({k: ' '.join(v) for k, v in groups.items()})};\n")
    f.write("const by={};for(const k in R)for(const d of R[k].split(' '))by[d]=k;\n")
    f.write("export const rating=site=>{const p=String(site).toLowerCase().split('.');for(let i=0;i<p.length-1;i++){const q=by[p.slice(i).join('.')];if(q)return q}return'u'};\n")
print({k: len(v) for k, v in groups.items()})
