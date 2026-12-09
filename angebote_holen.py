"""Liest Angebote von kaufDA-Sortimentsseiten (eingebettete JSON-Daten) und gibt sie als JSON-Liste aus.
Aufruf: python3 kaufda.py Lidl:Fleisch REWE:Hackfleisch ...
Standort: Köln (Cookie). Nur Angebote des angefragten Markts.
"""
import json, re, sys, urllib.parse, urllib.request

LOC = urllib.parse.quote(json.dumps({"city": "Köln", "cityDisplayName": "Köln", "countryCode": "DE", "lat": 50.9375, "lng": 6.9603, "zip": "50667"}, ensure_ascii=False))
UA = "Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/120 Safari/537.36"

def fetch(store, cat):
    global STORE
    STORE = store
    url = f"https://www.kaufda.de/{store}/Sortiment/{urllib.parse.quote(cat)}"
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "de-DE,de", "Cookie": "location=" + LOC})
    try:
        s = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    except Exception as e:
        return url, None, str(e)
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', s, re.S)
    if not m:
        return url, [], "keine Daten"
    out = []
    def walk(o):
        if isinstance(o, dict):
            if "prices" in o and "validFrom" in o and o.get("type") == "OFFER" and (o.get("publisherName") or "").lower().startswith(STORE.lower()[:4]):
                p = o.get("prices") or {}
                out.append({
                    "markt": o.get("publisherName"), "produkt": o.get("title"), "marke": o.get("brand"),
                    "info": o.get("description"), "preis": p.get("mainPriceFormatted"),
                    "grundpreis": p.get("priceByBaseUnit"),
                    "von": (o.get("validFrom") or "")[:10], "bis": (o.get("validUntil") or "")[:10],
                })
            for v in o.values(): walk(v)
        elif isinstance(o, list):
            for v in o: walk(v)
    walk(json.loads(m.group(1)))
    return url, out, None

if __name__ == "__main__":
    res = []
    for arg in sys.argv[1:]:
        store, cat = arg.split(":")
        url, items, err = fetch(store, cat)
        print(f"{url}: {'FEHLER '+err if err else len(items)}", file=sys.stderr)
        for it in items or []:
            it["kategorie"] = cat; res.append(it)
    print(json.dumps(res, ensure_ascii=False, indent=1))
