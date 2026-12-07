"""Keep a, b, d, u (and their accented forms) on the baseline in the Industry webfonts.

Why (rc.4, DESIGN-DECISIONS #354): Industry's TrueType hinting places the INSIDE of those letters'
bowls first, rounding DOWN (below 42 ppem), then puts the bottom stroke a rounded thickness under
it. Whenever the thickness rounds up, the bottom lands one pixel below the baseline, so at most UI
sizes those four letters read one pixel low next to n, o, x, e. This script swaps the two roles in
each affected glyph (the bottom point is anchored to the baseline, the inside is placed from it),
restores the reference points the original left behind, and moves the 4-6 unit overshoot points
onto the baseline. Everything else in the files stays byte-identical (only glyf/loca/head change).

Idempotent: a fixed glyph no longer dips, so a second run changes nothing.

Usage (needs fontTools and brotli: `python -m pip install fonttools brotli`):
    python scripts/fix-industry-baseline.py               # fix src/app/fonts/industry-*.woff2 in place
    python scripts/fix-industry-baseline.py --check       # list what would change, exit 1 if anything
"""
import glob
import os
import sys

from fontTools.ttLib import TTFont

FONT_GLOB = os.path.join(os.path.dirname(__file__), "..", "src", "app", "fonts", "industry-*.woff2")


def fix_glyph(glyf, gname):
    """Return True when the glyph was changed."""
    g = glyf[gname]
    if g.numberOfContours <= 0 or g.isComposite() or not (-10 < g.yMin < 0) or not g.program:
        return False
    coords, _ends, flags = g.getCoordinates(glyf)
    dipping = [i for i, (_x, y) in enumerate(coords) if y < 0]
    dipping_on_curve = {i for i in dipping if flags[i] & 1}
    lines = g.program.getAssembly()
    ops = [line.split("/*")[0].strip() for line in lines]
    for k in range(len(ops) - 7):
        # PUSHB A 0 0 / CALL       fn0: anchor point A to cvt 0 (the baseline), round down below 42 ppem
        # PUSHB B / MDRP[...]       place B (the bottom on-curve point) a rounded distance from A
        if not (ops[k].startswith("PUSHB[") and "3 values" in lines[k] and ops[k + 1].isdigit()
                and ops[k + 2] == "0" and ops[k + 3] == "0" and ops[k + 4] == "CALL[ ]"
                and ops[k + 5].startswith("PUSHB[") and "1 value" in lines[k + 5]
                and ops[k + 6].isdigit() and int(ops[k + 6]) in dipping_on_curve
                and ops[k + 7].startswith("MDRP[")):
            continue
        a_pt, b_pt, mdrp = ops[k + 1], ops[k + 6], ops[k + 7]
        swapped = [
            "PUSHB[ ]", b_pt, "0", "0", "CALL[ ]",  # anchor the bottom to the baseline
            "PUSHB[ ]", a_pt, mdrp,  # place the inside from it
            "PUSHB[ ]", b_pt, a_pt, a_pt, "SRP0[ ]", "SRP1[ ]", "SRP2[ ]",  # rp0 = rp1 = A, rp2 = B, as before
        ]
        g.program.fromAssembly(lines[:k] + swapped + lines[k + 8:])
        for i in dipping:
            coords[i] = (coords[i][0], 0)
        g.recalcBounds(glyf)
        return True
    return False


def main():
    check = "--check" in sys.argv
    paths = sorted(glob.glob(FONT_GLOB))
    if not paths:
        sys.exit("no Industry files found at " + FONT_GLOB)
    pending = 0
    for path in paths:
        font = TTFont(path)
        glyf = font["glyf"]
        changed = [name for name in font.getGlyphOrder() if fix_glyph(glyf, name)]
        pending += len(changed)
        print(f"{os.path.basename(path)}: {len(changed)} glyph(s) {'to fix' if check else 'fixed'}"
              + (f" ({' '.join(changed)})" if changed else ""))
        if changed and not check:
            font.save(path)
    if check and pending:
        sys.exit(1)


if __name__ == "__main__":
    main()
