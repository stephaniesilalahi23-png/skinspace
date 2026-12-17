"""SKINSPACE — model keuangan 12 bulan, 3 skenario (formula Excel hidup, bisa diedit di sheet Asumsi).

Jalankan: python3 scripts/build_financial_model.py  -> docs/SKINSPACE_Financial_Model.xlsx
Semua angka input = ASUMSI SIMULASI (kecuali yang ditandai 'data'). Ganti sel biru di sheet Asumsi dengan data aktual.
"""
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as L

OUT = "/home/user/skinspace/docs/SKINSPACE_Financial_Model.xlsx"
wb = Workbook()
BLUE = Font(color="0000FF")
BOLD = Font(bold=True)
HDR = PatternFill("solid", fgColor="1D1A2B")
HDRF = Font(bold=True, color="FFFFFF")
SOFT = PatternFill("solid", fgColor="EFECFF")
INPUT = PatternFill("solid", fgColor="FFF8DC")
thin = Side(style="thin", color="DDDDDD")
RP = '"Rp"#,##0;[Red]-"Rp"#,##0'
PCT = "0.0%"
SC = ["Conservative", "Moderate", "Optimistic"]

# ------------------------------------------------------------------ Asumsi
A = wb.active
A.title = "Asumsi"
A["A1"] = "SKINSPACE — Asumsi model keuangan (sel kuning/biru = input, ubah sesuai data aktual)"; A["A1"].font = Font(bold=True, size=13)
A["A2"] = "Sumber: lihat kolom Keterangan. 'Data' = berbasis riset Des 2026; 'Asumsi' = estimasi simulasi yang wajib divalidasi."
A.append([])
A.append(["Parameter", "Satuan", *SC, "Jenis", "Keterangan"])
for c in range(1, 8):
    A.cell(4, c).fill = HDR; A.cell(4, c).font = HDRF

rows = [
    # key, label, unit, cons, mod, opt, kind, note
    ("visitors", "Pengunjung website bulan 1", "orang", 2000, 4000, 8000, "Asumsi", "Dari konten organik TikTok/IG + iklan awal"),
    ("growth", "Pertumbuhan pengunjung per bulan", "%", 0.12, 0.18, 0.25, "Asumsi", "Compounding bulanan"),
    ("cr", "Conversion rate (pengunjung → order)", "%", 0.010, 0.015, 0.022, "Asumsi", "Benchmark umum e-commerce kecantikan 1–3%"),
    ("aov", "Average order value (sebelum diskon)", "Rp", 120000, 140000, 160000, "Asumsi", "Didorong AI routine & bundle; rutinitas quiz budget 150rb ≈ Rp142.500 (simulasi MVP)"),
    ("disc", "Diskon/promo (% dari nilai order)", "%", 0.05, 0.04, 0.04, "Asumsi", "Voucher, bundle 10% (sebagian order)"),
    ("cogs", "HPP (% dari harga jual referensi)", "%", 0.78, 0.75, 0.72, "Asumsi", "Diskon distributor 22–28% — WAJIB diganti price list resmi"),
    ("payfee", "Biaya payment gateway (% nilai order)", "%", 0.02, 0.018, 0.016, "Data/Asumsi", "QRIS ±0,7%, VA ±Rp4.000, e-wallet ±1,5–2% (cek tarif Midtrans/Xendit terbaru)"),
    ("shipsub", "Subsidi ongkir per order (rata-rata)", "Rp", 5000, 4000, 4000, "Asumsi", "Subsidi s.d. Rp10.000 hanya untuk order ≥ ambang (rata-rata per semua order)"),
    ("pack", "Packaging + bubble wrap per order", "Rp", 3000, 2500, 2500, "Asumsi", ""),
    ("ret", "Cadangan retur/rusak (% penjualan)", "%", 0.015, 0.01, 0.01, "Asumsi", ""),
    ("kol", "Komisi affiliate/KOL (% penjualan)", "%", 0.02, 0.025, 0.03, "Asumsi", "≈30% order dari affiliate × komisi 7–10%"),
    ("ads", "Biaya iklan & konten tetap / bulan", "Rp", 1500000, 2500000, 4000000, "Asumsi", "Lean: konten organik founder + iklan kecil; standar Rp5 jt (lihat sensitivitas)"),
    ("staff", "CS & admin part-time / bulan", "Rp", 0, 1500000, 2500000, "Asumsi", "Lean: founder pegang CS di awal (conservative)"),
    ("tech", "Hosting, domain, tools, AI API / bulan", "Rp", 400000, 600000, 1000000, "Asumsi", "Vercel/Supabase free→pro, WA Business API, Claude API"),
    ("misc", "Lain-lain / bulan", "Rp", 300000, 500000, 750000, "Asumsi", "ATK, admin bank, dll."),
    ("cap_legal", "Modal: legalitas (NIB, PT perorangan/CV, NPWP)", "Rp", 1500000, 2000000, 3000000, "Asumsi", ""),
    ("cap_web", "Modal: website & AI MVP", "Rp", 3000000, 5000000, 10000000, "Asumsi", "MVP sudah ada; biaya = integrasi payment/ongkir + backend oleh freelancer"),
    ("cap_brand", "Modal: branding, foto, konten awal", "Rp", 2000000, 3500000, 6000000, "Asumsi", ""),
    ("cap_stock", "Modal: stok awal (top SKU)", "Rp", 7500000, 10000000, 20000000, "Asumsi", "±15–20 SKU terlaris, 6–12 pcs/SKU"),
    ("cap_launch", "Modal: kampanye launching", "Rp", 2000000, 4000000, 7000000, "Asumsi", "Seeding KOL + giveaway"),
    ("cap_reserve", "Modal: dana cadangan operasional", "Rp", 5000000, 7500000, 10000000, "Asumsi", "≥ 2 bulan biaya tetap"),
]
ref = {}
for i, (k, lab, unit, a, b, c, kind, note) in enumerate(rows):
    r = 5 + i
    A.cell(r, 1, lab); A.cell(r, 2, unit)
    for j, v in enumerate((a, b, c)):
        cell = A.cell(r, 3 + j, v); cell.font = BLUE; cell.fill = INPUT
        cell.number_format = PCT if unit == "%" else (RP if unit == "Rp" else "#,##0")
    A.cell(r, 6, kind); A.cell(r, 7, note)
    ref[k] = r
A.column_dimensions["A"].width = 46; A.column_dimensions["B"].width = 8
for c in "CDE": A.column_dimensions[c].width = 16
A.column_dimensions["F"].width = 12; A.column_dimensions["G"].width = 70
A.freeze_panes = "C5"


def aref(key, s):  # absolute ref to scenario column s (0..2)
    return f"Asumsi!${L(3 + s)}${ref[key]}"


# ------------------------------------------------------------------ Proyeksi per skenario
line_rows = {}
for s, name in enumerate(SC):
    ws = wb.create_sheet(f"Proyeksi {name}")
    ws["A1"] = f"Proyeksi 12 bulan — skenario {name}"; ws["A1"].font = Font(bold=True, size=13)
    ws.append([])
    ws.append(["Komponen", *[f"Bulan {m}" for m in range(1, 13)], "Total Thn 1"])
    for c in range(1, 15):
        ws.cell(3, c).fill = HDR; ws.cell(3, c).font = HDRF
    lines = [
        ("vis", "Pengunjung", "#,##0"),
        ("ord", "Jumlah order", "#,##0"),
        ("gross", "Penjualan kotor (GMV)", RP),
        ("disc", "Diskon & promo", RP),
        ("net", "Penjualan bersih", RP),
        ("cogs", "HPP (harga beli produk)", RP),
        ("gp", "Laba kotor", RP),
        ("gpm", "Gross profit margin", PCT),
        ("pay", "Biaya transaksi (payment gateway)", RP),
        ("ship", "Subsidi ongkir", RP),
        ("pack", "Packaging", RP),
        ("ret", "Cadangan retur", RP),
        ("kol", "Komisi affiliate/KOL", RP),
        ("contrib", "Margin kontribusi", RP),
        ("ads", "Iklan & konten", RP),
        ("staff", "CS & admin", RP),
        ("tech", "Tech & AI", RP),
        ("misc", "Lain-lain", RP),
        ("fixed", "Total biaya tetap", RP),
        ("np", "Laba (rugi) bersih operasional", RP),
        ("cum", "Kumulatif laba − modal awal", RP),
        ("bep", "Bulan balik modal (flag)", "0"),
    ]
    R = {k: 4 + i for i, (k, _, _) in enumerate(lines)}
    line_rows = R
    for i, (k, lab, fmt) in enumerate(lines):
        r = R[k]
        ws.cell(r, 1, lab)
        if k in ("gp", "contrib", "np", "cum", "net"):
            ws.cell(r, 1).font = BOLD
        for m in range(1, 13):
            col = L(1 + m)
            prev = L(m)
            f = {
                "vis": f"={aref('visitors', s)}" if m == 1 else f"=ROUND({prev}{R['vis']}*(1+{aref('growth', s)}),0)",
                "ord": f"=ROUND({col}{R['vis']}*{aref('cr', s)},0)",
                "gross": f"={col}{R['ord']}*{aref('aov', s)}",
                "disc": f"={col}{R['gross']}*{aref('disc', s)}",
                "net": f"={col}{R['gross']}-{col}{R['disc']}",
                "cogs": f"={col}{R['gross']}*{aref('cogs', s)}",
                "gp": f"={col}{R['net']}-{col}{R['cogs']}",
                "gpm": f"=IF({col}{R['net']}=0,0,{col}{R['gp']}/{col}{R['net']})",
                "pay": f"={col}{R['net']}*{aref('payfee', s)}",
                "ship": f"={col}{R['ord']}*{aref('shipsub', s)}",
                "pack": f"={col}{R['ord']}*{aref('pack', s)}",
                "ret": f"={col}{R['net']}*{aref('ret', s)}",
                "kol": f"={col}{R['net']}*{aref('kol', s)}",
                "contrib": f"={col}{R['gp']}-{col}{R['pay']}-{col}{R['ship']}-{col}{R['pack']}-{col}{R['ret']}-{col}{R['kol']}",
                "ads": f"={aref('ads', s)}",
                "staff": f"={aref('staff', s)}",
                "tech": f"={aref('tech', s)}",
                "misc": f"={aref('misc', s)}",
                "fixed": f"=SUM({col}{R['ads']}:{col}{R['misc']})",
                "np": f"={col}{R['contrib']}-{col}{R['fixed']}",
                "cum": (f"=-Ringkasan!${L(2 + s)}$5+{col}{R['np']}" if m == 1 else f"={prev}{R['cum']}+{col}{R['np']}"),
                "bep": (f"=IF({col}{R['cum']}>=0,{m},\"\")" if m == 1 else f"=IF(AND({col}{R['cum']}>=0,{prev}{R['cum']}<0),{m},\"\")"),
            }[k]
            c = ws.cell(r, 1 + m, f); c.number_format = fmt
        tot = ws.cell(r, 14)
        if k in ("gpm",):
            tot.value = f"=IF(N{R['net']}=0,0,N{R['gp']}/N{R['net']})"
        elif k == "cum":
            tot.value = f"=M{R['cum']}"
        elif k == "bep":
            tot.value = None
        else:
            tot.value = f"=SUM(B{r}:M{r})"
        tot.number_format = fmt; tot.font = BOLD
        if k in ("gp", "contrib", "np"):
            for c in range(1, 15): ws.cell(r, c).fill = SOFT
    ws.column_dimensions["A"].width = 34
    for c in range(2, 15): ws.column_dimensions[L(c)].width = 14
    ws.freeze_panes = "B4"

# ------------------------------------------------------------------ Ringkasan
S = wb.create_sheet("Ringkasan", 0)
S["A1"] = "SKINSPACE — Ringkasan proyeksi keuangan tahun 1 (simulasi)"; S["A1"].font = Font(bold=True, size=14)
S["A2"] = "Semua angka adalah SIMULASI berbasis asumsi di sheet 'Asumsi'. Bukan jaminan hasil."
S.append([])
S.append(["Metrik", *SC])
for c in range(1, 5): S.cell(4, c).fill = HDR; S.cell(4, c).font = HDRF
R = line_rows
summary = [
    ("Modal awal (total)", lambda s: "=" + "+".join(aref(k, s) for k in ("cap_legal", "cap_web", "cap_brand", "cap_stock", "cap_launch", "cap_reserve")), RP),
    ("Total order tahun 1", lambda s: f"='Proyeksi {SC[s]}'!N{R['ord']}", "#,##0"),
    ("Penjualan bersih tahun 1", lambda s: f"='Proyeksi {SC[s]}'!N{R['net']}", RP),
    ("Laba kotor tahun 1", lambda s: f"='Proyeksi {SC[s]}'!N{R['gp']}", RP),
    ("Gross profit margin", lambda s: f"='Proyeksi {SC[s]}'!N{R['gpm']}", PCT),
    ("Margin kontribusi tahun 1", lambda s: f"='Proyeksi {SC[s]}'!N{R['contrib']}", RP),
    ("Laba (rugi) bersih operasional tahun 1", lambda s: f"='Proyeksi {SC[s]}'!N{R['np']}", RP),
    ("Net margin", lambda s: f"=IF(B7=0,0,'Proyeksi {SC[s]}'!N{R['np']}/'Proyeksi {SC[s]}'!N{R['net']})".replace("B7", f"{L(2 + s)}7"), PCT),
    ("Penjualan bersih bulan 12", lambda s: f"='Proyeksi {SC[s]}'!M{R['net']}", RP),
    ("Laba bersih bulan 12", lambda s: f"='Proyeksi {SC[s]}'!M{R['np']}", RP),
    ("Kontribusi per order", lambda s: f"={aref('aov', s)}*(1-{aref('disc', s)})-{aref('aov', s)}*{aref('cogs', s)}-{aref('aov', s)}*(1-{aref('disc', s)})*({aref('payfee', s)}+{aref('ret', s)}+{aref('kol', s)})-{aref('shipsub', s)}-{aref('pack', s)}", RP),
    ("Biaya tetap per bulan", lambda s: "=" + "+".join(aref(k, s) for k in ("ads", "staff", "tech", "misc")), RP),
    ("BEP operasional (order / bulan)", lambda s: f"=ROUNDUP({L(2 + s)}16/{L(2 + s)}15,0)", "#,##0"),
    ("Bulan pertama laba operasional ≥ 0", lambda s: f"=IFERROR(INDEX('Proyeksi {SC[s]}'!B3:M3,MATCH(TRUE,INDEX('Proyeksi {SC[s]}'!B{R['np']}:M{R['np']}>=0,0),0)),\"> 12 bulan\")", "@"),
    ("Bulan balik modal (payback)", lambda s: f"=IF(COUNT('Proyeksi {SC[s]}'!B{R['bep']}:M{R['bep']})=0,\"> 12 bulan\",\"Bulan \"&MIN('Proyeksi {SC[s]}'!B{R['bep']}:M{R['bep']}))", "@"),
    ("Kas akhir bulan 12 (kumulatif − modal)", lambda s: f"='Proyeksi {SC[s]}'!M{R['cum']}", RP),
]
for i, (lab, fn, fmt) in enumerate(summary):
    r = 5 + i
    S.cell(r, 1, lab)
    for s in range(3):
        c = S.cell(r, 2 + s, fn(s)); c.number_format = fmt
S.column_dimensions["A"].width = 44
for c in "BCD": S.column_dimensions[c].width = 20
S["A23"] = "Catatan:"; S["A23"].font = BOLD
notes = [
    "1. HPP adalah asumsi terbesar. Setelah mendapat price list distributor resmi, ganti baris 'HPP' di sheet Asumsi.",
    "2. Laba bersih operasional belum termasuk pajak (PPh Final UMKM 0,5% omzet bila memenuhi syarat PP 55/2022) dan gaji founder.",
    "3. 'Bulan pertama laba ≥ 0' = BEP operasional; 'payback' = saat kumulatif laba menutup seluruh modal awal.",
    "4. Fase affiliate (bulan 0–2, tanpa stok) tidak dimodelkan di sini karena pendapatannya kecil; lihat dokumen 09.",
]
for i, n in enumerate(notes):
    S.cell(24 + i, 1, n)

wb.save(OUT)
print("saved", OUT)
