import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from p4 import PAGES
json.dump(PAGES, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "pages.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("pages.json", list(PAGES))
