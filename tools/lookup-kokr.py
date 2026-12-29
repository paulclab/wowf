#!/usr/bin/env python3
"""WoW Forever (1.60.1) Official koKR Name Lookup & Workspace Audit Tool.

Reads the live local WoW Forever 1.60.1 koKR/enUS databases inside BayzUI-Data
(LocalItems, LocalRecipes, Names-koKR, Names-enUS), BayzUI-MapFinder, ForeverLevelingBiS,
and WhatsTraining_RecipeSources to guarantee 100% official Korean names and eliminate
LLM direct-translation errors (e.g., Shadowgem -> '암흑석' instead of '음영석').

Usage:
  python tools/lookup-kokr.py Shadowgem
  python tools/lookup-kokr.py 1210
  python tools/lookup-kokr.py "음영석"
  python tools/lookup-kokr.py --audit
  python tools/lookup-kokr.py --audit --strict
"""
import argparse
import os
import re
import sys

WOW_ADDONS_DEFAULT = os.path.join(
    os.environ.get("ProgramFiles(x86)", r"C:\Program Files (x86)"),
    "World of Warcraft", "_forever_", "Interface", "AddOns"
)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def load_packed_names(addons_dir, locale):
    """Parse BayzUI-Data/Modules/Names-<locale>/Names_*.lua -> {category: {id_int: name}}."""
    out = {}
    mod_dir = os.path.join(addons_dir, "BayzUI-Data", "Modules", f"Names-{locale}")
    if not os.path.isdir(mod_dir):
        return out
    pat = re.compile(r'_RegisterPacked\("[^"]+",\s*"[^"]+",\s*"([^"]+)",\s*\[=\[(.*?)\]=\]\)', re.S)
    for fn in sorted(os.listdir(mod_dir)):
        if not fn.endswith(".lua"):
            continue
        txt = open(os.path.join(mod_dir, fn), encoding="utf-8", errors="ignore").read()
        for m in pat.finditer(txt):
            cat = m.group(1)
            bucket = out.setdefault(cat, {})
            for line in m.group(2).splitlines():
                if "\t" not in line:
                    continue
                k, v = line.split("\t", 1)
                k = k.strip()
                v = v.strip()
                if k.isdigit() and v:
                    bucket[int(k)] = v
    return out


def load_local_catalog(addons_dir):
    """Parse BayzUI-Data/Catalog/Pages/LocalItems_*.lua & LocalRecipes_*.lua via exact \\x1e/\\x1f delimiters."""
    items = {}    # id -> {ko, en, quality, level, required}
    recipes = {}  # id -> {ko, skill, rank, result}
    pages_dir = os.path.join(addons_dir, "BayzUI-Data", "Catalog", "Pages")
    if not os.path.isdir(pages_dir):
        return items, recipes

    row_pat = re.compile(r'\[\d+\]="((?:[^"\\]|\\.)*)"')
    for fn in sorted(os.listdir(pages_dir)):
        if not fn.endswith(".lua"):
            continue
        is_item = fn.startswith("LocalItems_")
        is_rec = fn.startswith("LocalRecipes_")
        if not (is_item or is_rec):
            continue
        txt = open(os.path.join(pages_dir, fn), encoding="utf-8", errors="ignore").read()
        for m in row_pat.finditer(txt):
            raw = m.group(1).replace('\\"', '"').replace("\\\\", "\\")
            for rec in raw.split("\x1e"):
                if not rec:
                    continue
                fields = rec.split("\x1f")
                if len(fields) < 2 or not fields[0].isdigit():
                    continue
                rid = int(fields[0])
                if is_item:
                    ko = fields[1].strip()
                    en = fields[2].strip() if len(fields) > 2 else ""
                    lvl = int(fields[4]) if len(fields) > 4 and fields[4].isdigit() else 0
                    req = int(fields[5]) if len(fields) > 5 and fields[5].isdigit() else 0
                    items[rid] = {"ko": ko, "en": en, "level": lvl, "req": req}
                elif is_rec:
                    ko = fields[1].strip()
                    recipes[rid] = {"ko": ko}
    return items, recipes


def build_index(addons_dir):
    """Merge LocalItems + Names-koKR + Names-enUS into unified lookup tables."""
    cat_items, cat_recipes = load_local_catalog(addons_dir)
    ko_names = load_packed_names(addons_dir, "koKR")
    en_names = load_packed_names(addons_dir, "enUS")

    # Unified item map: id -> (ko, en)
    item_id_map = {}
    all_item_ids = set(cat_items.keys()) | set(ko_names.get("item", {}).keys()) | set(en_names.get("item", {}).keys())
    for iid in all_item_ids:
        ci = cat_items.get(iid, {})
        ko = ci.get("ko") or ko_names.get("item", {}).get(iid, "")
        en = ci.get("en") or en_names.get("item", {}).get(iid, "")
        if ko:
            item_id_map[iid] = (ko, en)

    item_en_map = {}
    item_ko_map = {}
    for iid, (ko, en) in item_id_map.items():
        if en:
            item_en_map.setdefault(en.lower(), []).append((iid, ko, en))
        item_ko_map.setdefault(ko, []).append((iid, en))

    # Other categories from Names-koKR / Names-enUS (npc, quest, object, spell, etc.)
    other_cats = {}
    for cat in sorted(set(ko_names.keys()) - {"item"}):
        ko_b = ko_names.get(cat, {})
        en_b = en_names.get(cat, {})
        other_cats[cat] = {cid: (ko_b[cid], en_b.get(cid, "")) for cid in ko_b}

    return item_id_map, item_en_map, item_ko_map, cat_recipes, other_cats


def audit_workspace(item_id_map, item_en_map, item_ko_map):
    """Audit data/wow-db-items.js and data/prices.js against official 1.60.1 koKR item names."""
    items_js = os.path.join(ROOT, "data", "wow-db-items.js")
    prices_js = os.path.join(ROOT, "data", "prices.js")
    mismatches = []

    if os.path.isfile(items_js):
        txt = open(items_js, encoding="utf-8").read()
        for m in re.finditer(r"^  (['\"])(.+?)\1\s*:\s*\{(.*?)^\s*\},?", txt, re.M | re.S):
            key = m.group(2)
            body = m.group(3)
            if "alias:" in body:
                continue
            en_m = re.search(r"en:\s*'([^']+)'", body)
            if not en_m:
                continue
            en = en_m.group(1).strip()
            if en.startswith("Enchant ") or en.startswith("Formula:") or en.startswith("Conjure "):
                continue
            hits = item_en_map.get(en.lower(), [])
            if hits:
                official_kos = sorted({ko for _, ko, _ in hits})
                if key not in official_kos:
                    mismatches.append(("wow-db-items.js", key, en, official_kos, sorted({i for i, _, _ in hits})))

    if os.path.isfile(prices_js):
        ptxt = open(prices_js, encoding="utf-8").read()
        pnames = sorted(set(re.findall(r"name:\s*'([^']+)'", ptxt)))
        for pnm in pnames:
            if pnm not in item_ko_map:
                ns = pnm.replace(" ", "")
                space_hits = [k for k in item_ko_map.keys() if k.replace(" ", "") == ns]
                mismatches.append(("prices.js", pnm, "(not exact official koKR)", space_hits or ["CHECK_EN"], []))

    return mismatches


def main():
    parser = argparse.ArgumentParser(description="WoW Forever (1.60.1) Official koKR Name Lookup & Audit")
    parser.add_argument("query", nargs="*", help="Item/NPC/Quest ID, English name, or Korean name")
    parser.add_argument("--audit", action="store_true", help="Audit dashboard DB files against official 1.60.1 koKR DB")
    parser.add_argument("--strict", action="store_true", help="Exit with code 1 if audit finds any mismatch")
    parser.add_argument("--addons", default=WOW_ADDONS_DEFAULT, help="Path to _forever_/Interface/AddOns")
    args = parser.parse_args()

    if not os.path.isdir(args.addons):
        print(f"[WARN] Local WoW Forever AddOns path not found: {args.addons}")
        sys.exit(0)

    item_id_map, item_en_map, item_ko_map, cat_recipes, other_cats = build_index(args.addons)

    if args.audit:
        cats_summary = ", ".join(f"{k}={len(v)}" for k, v in other_cats.items())
        print(f"[AUDIT] Loaded official 1.60.1 koKR DB: items={len(item_id_map)}, recipes={len(cat_recipes)}" + (f", {cats_summary}" if cats_summary else ""))
        mismatches = audit_workspace(item_id_map, item_en_map, item_ko_map)
        if not mismatches:
            print("[PASS] 0 official koKR naming mismatches across wow-db-items.js & prices.js!")
            return
        print(f"[FAIL] {len(mismatches)} official koKR naming mismatches found:")
        for src, key, en, offs, ids in mismatches:
            print(f"  - [{src}] '{key}' (en='{en}') => official koKR: {offs} (IDs={ids})")
        if args.strict:
            sys.exit(1)
        return

    if not args.query:
        parser.print_help()
        return

    q = " ".join(args.query).strip()
    ql = q.lower()
    print(f"=== WoW Forever 1.60.1 Official koKR Lookup: '{q}' ===")
    found = 0

    if q.isdigit():
        iid = int(q)
        if iid in item_id_map:
            ko, en = item_id_map[iid]
            print(f"  [ITEM {iid}] {ko}  (en: {en or '-'})")
            found += 1
        for cat, mp in other_cats.items():
            if iid in mp:
                ko, en = mp[iid]
                print(f"  [{cat.upper()} {iid}] {ko}  (en: {en or '-'})")
                found += 1
    else:
        if ql in item_en_map:
            for iid, ko, en in item_en_map[ql]:
                print(f"  [ITEM {iid}] {ko}  (en: {en})")
                found += 1
        if q in item_ko_map:
            for iid, en in item_ko_map[q]:
                print(f"  [ITEM {iid}] {q}  (en: {en or '-'})")
                found += 1
        # Exact match in other categories
        for cat, mp in other_cats.items():
            for cid, (ko, en) in mp.items():
                if ql == en.lower() or ql == ko.lower():
                    print(f"  [{cat.upper()} {cid}] {ko}  (en: {en or '-'})")
                    found += 1
        # Substring fallback if no exact hits
        if found == 0:
            for iid, (ko, en) in item_id_map.items():
                if ql in ko.lower() or ql in en.lower():
                    print(f"  [ITEM {iid}] {ko}  (en: {en or '-'})")
                    found += 1
                    if found >= 20:
                        break
            for cat, mp in other_cats.items():
                cnt = 0
                for cid, (ko, en) in mp.items():
                    if ql in ko.lower() or ql in en.lower():
                        print(f"  [{cat.upper()} {cid}] {ko}  (en: {en or '-'})")
                        found += 1
                        cnt += 1
                        if cnt >= 10:
                            break

    if found == 0:
        print("  (No match in local BayzUI-Data 1.60.1 koKR DB — try shorter keyword or wowf.io/ko)")


if __name__ == "__main__":
    main()
