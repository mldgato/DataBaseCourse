# -*- coding: utf-8 -*-
# Convierte un .docx de TEORÍA (generado con lib-leccion.js) en un FRAGMENTO HTML
# con estilos EN LÍNEA en cada etiqueta, listo para pegar en el editor de la plataforma.
# No emite <html>/<head>/<body>: solo el contenido.
#   Uso:  python3 docx2html.py "entrada.docx" "salida.html"
import sys, re, html, zipfile

NAVY="#1f3864"; STEEL="#2e5496"; INK="#1e293b"; LINE="#e2e8f0"; LIGHT="#eaf0f8"; CHIP="#f1f5f9"; CODEBG="#0f172a"; CODEINK="#e2e8f0"; OK="#1f7a3d"

def esc(s): return s.replace("&","&amp;").replace("<","&lt;").replace(">","&gt;")
def unesc(s): return html.unescape(s)

def runs_of(p):
    return re.findall(r"<w:r\b[^>]*>(.*?)</w:r>", p, re.S)

def run_text(r):
    return "".join(unesc(m) for m in re.findall(r"<w:t[^>]*>(.*?)</w:t>", r, re.S))

def run_html(r):
    """Renderiza un run como HTML respetando negrita e inline-code."""
    t = run_text(r)
    if not t: return ""
    rpr = re.search(r"<w:rPr>(.*?)</w:rPr>", r, re.S)
    rpr = rpr.group(1) if rpr else ""
    is_code = 'w:ascii="Consolas"' in rpr
    is_bold = "<w:b/>" in rpr or "<w:b " in rpr
    color = re.search(r'<w:color w:val="([0-9A-Fa-f]{6})"', rpr)
    color = color.group(1).upper() if color else ""
    if is_code:
        return ('<code style="font-family:Consolas,\'Courier New\',monospace;background:%s;border:1px solid %s;'
                'border-radius:4px;padding:1px 5px;color:%s;font-size:0.92em;">%s</code>' % (CHIP, LINE, STEEL, esc(t)))
    if is_bold and color == "1F3864":
        return '<strong style="color:%s;font-weight:700;">%s</strong>' % (NAVY, esc(t))
    if is_bold:
        return "<strong>%s</strong>" % esc(t)
    return esc(t)

def inline(p):
    return "".join(run_html(r) for r in runs_of(p))

def para_props(p):
    ppr = re.search(r"<w:pPr>(.*?)</w:pPr>", p, re.S)
    ppr = ppr.group(1) if ppr else ""
    style = re.search(r'<w:pStyle w:val="([^"]+)"', ppr)
    fill = re.search(r'<w:shd[^>]*w:fill="([0-9A-Fa-f]{6})"', ppr)
    return (style.group(1) if style else None,
            "<w:numPr>" in ppr,
            fill.group(1).upper() if fill else None)

def is_all_bold_navy(p):
    rs = runs_of(p)
    if not rs: return False
    any_text = False
    for r in rs:
        if not run_text(r).strip(): continue
        any_text = True
        rpr = re.search(r"<w:rPr>(.*?)</w:rPr>", r, re.S)
        rpr = rpr.group(1) if rpr else ""
        if not ("<w:b/>" in rpr or "<w:b " in rpr): return False
        c = re.search(r'<w:color w:val="([0-9A-Fa-f]{6})"', rpr)
        if not c or c.group(1).upper() != "1F3864": return False
    return any_text

def code_lines(p):
    parts = re.findall(r"(<w:br/>|<w:t[^>]*>.*?</w:t>)", p, re.S)
    out = ""
    for pt in parts:
        if pt == "<w:br/>": out += "\n"
        else: out += unesc(re.sub(r"<[^>]+>", "", pt))
    return out

def h(tag, style, txt): return '<%s style="%s">%s</%s>' % (tag, style, txt, tag)

def render_para(p):
    style, is_bullet, fill = para_props(p)
    if style == "Heading1":
        return ("blk", None, h("h2", "margin:26px 0 10px;color:%s;font-size:22px;font-weight:700;line-height:1.25;" % NAVY, esc(run_text(p).strip())))
    if style == "Heading2":
        return ("blk", None, h("h3", "margin:22px 0 8px;color:%s;font-size:18px;font-weight:700;" % STEEL, esc(run_text(p).strip())))
    if fill == "0F172A":  # bloque de código
        code = esc(code_lines(p))
        return ("blk", None, ('<pre style="margin:12px 0;background:%s;color:%s;padding:14px 16px;border-radius:10px;overflow:auto;'
                'font-family:Consolas,\'Courier New\',monospace;font-size:13.5px;line-height:1.55;"><code style="font-family:inherit;background:none;border:none;padding:0;color:inherit;">%s</code></pre>' % (CODEBG, CODEINK, code)))
    if is_bullet:
        return ("li", None, '<li style="margin:5px 0;color:%s;font-size:15px;line-height:1.6;">%s</li>' % (INK, inline(p)))
    # el.h3 (subtítulo en negrita navy)
    if is_all_bold_navy(p):
        return ("blk", None, h("h4", "margin:18px 0 6px;color:%s;font-size:16px;font-weight:700;" % NAVY, esc(run_text(p).strip())))
    # el.num (empieza con "N.  " en negrita)
    rs = runs_of(p)
    if rs and re.match(r"^\s*\d+\.\s{2}$", run_text(rs[0])):
        n = run_text(rs[0]).strip()
        rest = "".join(run_html(r) for r in rs[1:])
        return ("blk", None, '<p style="margin:0 0 8px;padding-left:4px;color:%s;font-size:15px;line-height:1.6;"><strong style="color:%s;font-weight:700;">%s&nbsp;&nbsp;</strong>%s</p>' % (INK, STEEL, esc(n), rest))
    txt = inline(p)
    if not txt.strip(): return ("blk", None, "")
    return ("blk", None, '<p style="margin:0 0 12px;color:%s;font-size:15px;line-height:1.6;text-align:justify;">%s</p>' % (INK, txt))

def render_table(tbl):
    rows = re.findall(r"<w:tr\b[^>]*>(.*?)</w:tr>", tbl, re.S)
    # callout = 1 fila, 1 celda, con relleno EAF0F8
    if len(rows) == 1:
        cells = re.findall(r"<w:tc\b[^>]*>(.*?)</w:tc>", rows[0], re.S)
        if len(cells) == 1 and "EAF0F8" in cells[0]:
            ps = re.findall(r"<w:p\b[^>]*>.*?</w:p>", cells[0], re.S)
            title = esc(run_text(ps[0]).strip()) if ps else ""
            body = "".join(inline(x) for x in ps[1:])
            return ('<div style="margin:14px 0;border-left:4px solid %s;background:%s;border-radius:8px;padding:12px 16px;">'
                    '<p style="margin:0 0 4px;color:%s;font-weight:700;text-transform:uppercase;font-size:12.5px;letter-spacing:0.4px;">%s</p>'
                    '<p style="margin:0;color:%s;font-size:14.5px;line-height:1.6;">%s</p></div>' % (STEEL, LIGHT, STEEL, title, INK, body))
    # tabla de datos: primera fila con relleno 1F3864 = cabecera
    out = '<table style="border-collapse:collapse;width:100%;margin:14px 0;font-size:14px;">'
    for i, r in enumerate(rows):
        cells = re.findall(r"<w:tc\b[^>]*>(.*?)</w:tc>", r, re.S)
        header = ("1F3864" in cells[0]) if cells else False
        out += "<tr>"
        for c in cells:
            txt = inline(c) or "&nbsp;"
            if header:
                out += '<th style="background:%s;color:#ffffff;text-align:left;padding:8px 12px;border:1px solid %s;font-weight:700;">%s</th>' % (NAVY, NAVY, txt)
            else:
                out += '<td style="padding:7px 12px;border:1px solid %s;color:%s;vertical-align:top;">%s</td>' % (LINE, INK, txt)
        out += "</tr>"
    out += "</table>"
    return out

def blocks(body):
    """Recorre <w:p> y <w:tbl> de nivel superior, en orden."""
    i = 0; res = []
    while i < len(body):
        t = body.find("<w:tbl>", i); pp = body.find("<w:p>", i)
        p2 = body.find("<w:p ", i)
        pstart = min([x for x in (pp, p2) if x >= 0], default=-1)
        if t < 0 and pstart < 0: break
        if t >= 0 and (pstart < 0 or t < pstart):
            end = body.find("</w:tbl>", t) + len("</w:tbl>")
            res.append(("tbl", body[t:end])); i = end
        else:
            end = body.find("</w:p>", pstart) + len("</w:p>")
            res.append(("p", body[pstart:end])); i = end
    return res

def convert(docx_path, out_path):
    x = zipfile.ZipFile(docx_path).read("word/document.xml").decode("utf-8")
    body = re.search(r"<w:body>(.*)</w:body>", x, re.S).group(1)
    bl = blocks(body)
    # Omitir la portada del Word (rótulo de unidad, título y línea de objetivo):
    # empezar en el primer bloque con estilo de encabezado (Descripción de la lección).
    start = 0
    for idx, (kind, xml) in enumerate(bl):
        if kind == "p" and para_props(xml)[0] in ("Heading1", "Heading2"):
            start = idx; break
    bl = bl[start:]
    items = []
    for kind, xml in bl:
        if kind == "tbl":
            items.append(("blk", render_table(xml)))
        else:
            role, _, out = render_para(xml)
            items.append((role, out))
    # agrupar <li> consecutivos en <ul>
    html_parts = []; run = []
    def flush():
        if run: html_parts.append('<ul style="margin:0 0 12px;padding-left:22px;">' + "".join(run) + "</ul>"); run.clear()
    for role, out in items:
        if not out: continue
        if role == "li" and out.startswith("<li"):
            run.append(out)
        else:
            flush(); html_parts.append(out)
    flush()
    frag = "\n".join(html_parts) + "\n"
    open(out_path, "w", encoding="utf-8").write(frag)
    print("OK", out_path.split("/")[-1], len(frag), "bytes")

if __name__ == "__main__":
    convert(sys.argv[1], sys.argv[2])
