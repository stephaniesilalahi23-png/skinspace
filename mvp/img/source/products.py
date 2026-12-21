"""Generate product illustration images for the SKINSPACE showcase (30 products).

Images are original packaging illustrations (not official brand photos).
Usage: python3 mvp/img/source/products.py  -> writes mvp/img/source/products.html
       node mvp/img/source/render.cjs       -> renders mvp/img/products/<id>.jpg
"""
import html, json, os

HERE = os.path.dirname(os.path.abspath(__file__))

# id: (pack, brand label, line, type, size, body color, accent color, dark body?)
P = {
    # ---- Wardah ----
    'wrd-pb-foam-oc':       ('tube',    'WARDAH', 'Perfect Bright', 'Creamy Foam\nBright + Oil Control', '50 ml', '#fbd3e1', '#d94c82', False),
    'wrd-lt-whip100':       ('tube',    'WARDAH', 'Lightening', 'Whip Facial Foam', '100 ml', '#fde4ec', '#c8507a', False),
    'wrd-micellar-gw':      ('tube',    'WARDAH', 'Lightening', 'Micellar\nGentle Wash', '50 ml', '#fbe9f0', '#b65a85', False),
    'wrd-pb-micellar100':   ('bottle',  'WARDAH', 'Perfect Bright', 'Tone Up\nMicellar Water', '100 ml', '#fcdce7', '#e0558d', False),
    'wrd-renew-toner':      ('bottle',  'WARDAH', 'Renew You', 'Toner Essence', '50 ml', '#ecdcb8', '#8c6a2c', False),
    'wrd-cs-exftoner':      ('bottle',  'WARDAH', 'Crystal Secret', 'Exfoliating Toner\nAHA + PHA', '100 ml', '#e9e3f7', '#6a5ab8', False),
    'wrd-lt-ampoule30':     ('dropper', 'WARDAH', 'Lightening', 'Serum Ampoule', '30 ml', '#f9d6e3', '#c4457a', False),
    'wrd-acnederm-serum15': ('dropper', 'WARDAH', 'Acnederm', 'Acne Care Serum', '15 ml', '#cfeee2', '#2a8f6f', False),
    'wrd-hydrarose-serum30':('dropper', 'WARDAH', 'Hydra Rose', 'Micro Gel Serum', '30 ml', '#f7cdd3', '#c24a5c', False),
    'wrd-renew-daymoist':   ('jar',     'WARDAH', 'Renew You', 'Lift & Firm\nDay Moisturizer', 'SPF 35 PA+++', '#efe1c0', '#8c6a2c', False),
    'wrd-uv-aqua30':        ('bottle',  'WARDAH', 'UV Shield', 'Aqua Fresh Essence\nSPF 50 PA++++', '30 ml', '#d3ebf8', '#2f86c4', False),
    'wrd-uv-active35':      ('bottle',  'WARDAH', 'UV Shield', 'Active Protection\nSPF 50 PA++++', '35 ml', '#ffe0bf', '#e07a1f', False),
    'wrd-uv-essential40':   ('tube',    'WARDAH', 'UV Shield', 'Essential Gel\nSunscreen Serum', '40 ml', '#cdf0ea', '#169a8f', False),
    'wrd-uv-stick22':       ('stick',   'WARDAH', 'UV Shield', 'Light Matte\nSun Stick', '22 g', '#d9e6f2', '#3d6f9e', False),
    # ---- Emina ----
    'emn-bs-fw100':         ('tube',    'EMINA', 'Bright Stuff', 'Face Wash', '100 ml', '#ffdcc7', '#f06a35', False),
    'emn-mp-fw50':          ('tube',    'EMINA', 'Ms. Pimple', 'Acne Solution\nFace Wash', '50 ml', '#d8f3e6', '#2f9e6c', False),
    'emn-skinbuddy50':      ('bottle',  'EMINA', 'Skin Buddy', 'Face Toner', '50 ml', '#dbeeff', '#3f82dc', False),
    'emn-bs-toner50':       ('bottle',  'EMINA', 'Bright Stuff', 'Face Toner', '50 ml', '#ffe3d1', '#f06a35', False),
    'emn-mp-gel20':         ('jar',     'EMINA', 'Ms. Pimple', 'Moisturizing Gel', '20 ml', '#d8f3e6', '#2f9e6c', False),
    'emn-glorad-gel50':     ('jar',     'EMINA', 'Glo Rad+', '9-Hyalucica\nGlow Moisture Gel', '50 ml', '#efe2ff', '#8f52d9', False),
    'emn-sunbattle60':      ('tube',    'EMINA', 'Sun Battle', 'Sunscreen\nSPF 30 PA+++', '60 ml', '#fff1b8', '#e09a00', False),
    'emn-lipmask-vp9':      ('pot',     'EMINA', 'Lip Mask', 'Vanilla Pretzel', '9 g', '#f6e3cf', '#a8703f', False),
    'emn-hyalupeptide-02':  ('lip',     'EMINA', 'Hyalupeptide', 'Color Melt Balm\n02 Peach Pop', '1,8 g', '#ffd3c6', '#f07a5c', False),
    # ---- Kahf ----
    'khf-oac-fw100':        ('tube',    'KAHF', 'Oil & Acne Care', 'Face Wash', '100 ml', '#2f5d50', '#cfe3d9', True),
    'khf-acnecalm-ss40':    ('tube',    'KAHF', 'Acne Calming', 'Sunscreen\nSPF 50', '40 ml', '#e4eee8', '#2f5d50', False),
    'khf-matte-stick22':    ('stick',   'KAHF', 'Invisible Matte', 'Sunscreen Stick', '22 g', '#3b6b5d', '#d7e8df', True),
    # ---- LABORÉ ----
    'lbr-gb-mild100':       ('pump',    'LABORÉ', 'GentleBiome', 'Mild Cleanser', '100 ml', '#e6ebff', '#4a63c9', False),
    'lbr-br-revive10':      ('tube',    'LABORÉ', 'BiomeRepair', 'Barrier Revive\nCream', '10 ml', '#eef1ff', '#4a63c9', False),
    'lbr-bp-physical10':    ('tube',    'LABORÉ', 'BiomeProtect', 'Physical\nSunscreen', '10 ml', '#e8f2ff', '#3a7bd5', False),
    # ---- Crystallure ----
    'cry-oilserum30':       ('dropper', 'CRYSTALLURE', 'Supreme', 'Revitalizing\nOil Serum', '30 ml', '#e7c48e', '#5e3b16', False),
}

def label(brand, line, typ, size, accent, dark, scale=1.0):
    ink = '#ffffff' if dark else '#1d1a2b'
    sub = 'rgba(255,255,255,.8)' if dark else 'rgba(29,26,43,.7)'
    t = '<br>'.join(html.escape(x) for x in typ.split('\n'))
    return (f'<div class="lbl" style="--s:{scale}">'
            f'<div class="b" style="color:{accent if not dark else "#ffffff"}">{html.escape(brand)}</div>'
            f'<div class="ln" style="color:{ink}">{html.escape(line)}</div>'
            f'<div class="rule" style="background:{accent}"></div>'
            f'<div class="ty" style="color:{sub}">{t}</div>'
            f'<div class="sz" style="color:{sub}">{html.escape(size)}</div></div>')

def pack(kind, body, accent, dark, lbl):
    cap = '#2b2838' if not dark else '#16241f'
    if kind == 'tube':
        return (f'<div class="tube"><div class="crimp" style="background:{body}"></div>'
                f'<div class="tbody" style="background:{body}">{lbl}</div>'
                f'<div class="tcap" style="background:{accent if not dark else cap}"></div></div>')
    if kind == 'bottle':
        return (f'<div class="bottle"><div class="bcap" style="background:{accent}"></div>'
                f'<div class="bneck" style="background:{body}"></div><div class="bbody" style="background:{body}">{lbl}</div></div>')
    if kind == 'dropper':
        return (f'<div class="dropper"><div class="bulb" style="background:{cap}"></div><div class="collar" style="background:{accent}"></div>'
                f'<div class="dbody" style="background:{body}">{lbl}</div></div>')
    if kind == 'pump':
        return (f'<div class="pump"><div class="nozzle" style="background:{cap}"></div><div class="stem" style="background:{cap}"></div>'
                f'<div class="pcollar" style="background:{accent}"></div><div class="pbody" style="background:{body}">{lbl}</div></div>')
    if kind == 'jar':
        return (f'<div class="jar"><div class="lid" style="background:{accent}"></div><div class="jbody" style="background:{body}">{lbl}</div></div>')
    if kind == 'pot':
        return (f'<div class="jar pot"><div class="lid" style="background:{accent}"></div><div class="jbody" style="background:{body}">{lbl}</div></div>')
    if kind == 'stick':
        return (f'<div class="stick"><div class="scap" style="background:{accent if not dark else body}"></div><div class="seam"></div>'
                f'<div class="sbody" style="background:{body}">{lbl}</div></div>')
    if kind == 'lip':
        return (f'<div class="stick lip"><div class="scap" style="background:{accent}"></div><div class="seam"></div>'
                f'<div class="sbody" style="background:{body}">{lbl}</div></div>')
    raise ValueError(kind)

SCALE = {'tube': 1.0, 'bottle': 1.0, 'dropper': .9, 'pump': 1.0, 'jar': 1.0, 'pot': .82, 'stick': .82, 'lip': .66}

cards = []
for pid, (kind, brand, line, typ, size, body, accent, dark) in P.items():
    lbl = label(brand, line, typ, size, accent, dark, SCALE[kind])
    cards.append(f'<section class="scene" id="{pid}" style="--bg:{body};--ac:{accent}">'
                 f'<div class="glow"></div><div class="floor"></div>{pack(kind, body, accent, dark, lbl)}'
                 f'<div class="mark">ilustrasi · SKINSPACE</div></section>')

CSS = open(os.path.join(HERE, 'products.css'), encoding='utf-8').read()
doc = f'<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>SKINSPACE product illustrations</title><style>{CSS}</style></head><body>{"".join(cards)}</body></html>'
open(os.path.join(HERE, 'products.html'), 'w', encoding='utf-8').write(doc)
json.dump(list(P.keys()), open(os.path.join(HERE, 'ids.json'), 'w'))
print(len(P), 'products')
