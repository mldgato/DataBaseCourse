#!/usr/bin/env python3
"""Extrae la estructura de preguntas (topics/questions) desde un Word de
'Lección X.Y - Preguntas.docx' generado por lib-preguntas.js, reconstruyendo
el mismo formato {meta?, topics:[{code,title,questions:[...]}]} que produce
el JS fuente (preguntasXY.js) para las lecciones que aún tienen ese fuente.

Uso: python3 extract_preguntas_docx.py "Lección X.Y - Preguntas.docx" [salida.json]
Si no hay salida.json, imprime el JSON a stdout.
"""
import zipfile, re, sys, json, html

LETTERS = ["a", "b", "c", "d", "e", "f"]
TYPE_BY_LABEL = {
    "Opción múltiple · una respuesta": "mc",
    "Selección múltiple · varias respuestas": "ms",
    "Arrastrar y soltar · completar el párrafo": "cloze",
    "Clasificación · agrupar en categorías": "sort",
    "Emparejar · relaciona los elementos": "match",
    "Ordenar secuencia · arrastra en el orden correcto": "order",
    "Arrastrar y emparejar · une cada palabra con su definición": "dragmatch",
}


def get_paragraphs(docx_path):
    with zipfile.ZipFile(docx_path) as z:
        xml = z.read("word/document.xml").decode("utf-8")
    paras = re.findall(r"<w:p\b.*?</w:p>", xml, re.S)
    out = []
    for p in paras:
        is_h1 = '<w:pStyle w:val="Heading1"' in p
        texts = re.findall(r"<w:t[^>]*>(.*?)</w:t>", p, re.S)
        txt = "".join(html.unescape(t) for t in texts)
        out.append({"h1": is_h1, "text": txt})
    return out


def parse_topics(paragraphs):
    topics = []
    cur_topic = None
    i = 0
    n = len(paragraphs)
    while i < n:
        p = paragraphs[i]
        if p["h1"]:
            m = re.match(r"^Tema\s+(\S+)\s+—\s+(.*)$", p["text"].strip())
            if m:
                cur_topic = {"code": m.group(1), "title": m.group(2), "questions": []}
                topics.append(cur_topic)
            i += 1
            continue
        m = re.match(r"^Pregunta\s+\d+\.\s+(.*)$", p["text"].strip())
        if m and cur_topic is not None:
            stem = m.group(1).strip()
            # siguiente párrafo: etiqueta de tipo
            i += 1
            if i >= n:
                break
            label = paragraphs[i]["text"].strip()
            qtype = TYPE_BY_LABEL.get(label)
            i += 1
            if qtype in ("mc", "ms"):
                options = []
                while i < n:
                    t = paragraphs[i]["text"].strip()
                    om = re.match(r"^([a-f])\)\s+(.*)$", t)
                    if not om:
                        break
                    otext = om.group(2)
                    ok = False
                    if "(respuesta correcta)" in otext:
                        ok = True
                        otext = re.sub(r"\s*\(respuesta correcta\)\s*$", "", otext).strip()
                    options.append({"t": otext, "ok": ok})
                    i += 1
                cur_topic["questions"].append({"type": qtype, "stem": stem, "options": options})
                continue
            elif qtype == "cloze":
                if i >= n:
                    break
                para_text = paragraphs[i]["text"]
                template = re.sub(r"______\((\d+)\)", lambda mm: "{" + mm.group(1) + "}", para_text).strip()
                i += 1
                bank = []
                if i < n and paragraphs[i]["text"].strip().startswith("Banco de palabras:"):
                    raw = paragraphs[i]["text"].split("Banco de palabras:", 1)[1]
                    bank = [w.strip() for w in raw.split("·") if w.strip()]
                    i += 1
                answers = []
                if i < n and paragraphs[i]["text"].strip().startswith("Respuestas:"):
                    raw = paragraphs[i]["text"].split("Respuestas:", 1)[1]
                    pairs = re.findall(r"\((\d+)\)\s*(.*?)(?=\s*\(\d+\)|$)", raw)
                    pairs.sort(key=lambda x: int(x[0]))
                    answers = [v.strip() for _, v in pairs]
                    i += 1
                cur_topic["questions"].append({
                    "type": "cloze", "stem": stem, "paragraph": template,
                    "bank": bank, "answers": answers,
                })
                continue
            elif qtype == "sort":
                cats = []
                if i < n and paragraphs[i]["text"].strip().startswith("Categorías:"):
                    raw = paragraphs[i]["text"].split("Categorías:", 1)[1]
                    cats = [w.strip() for w in raw.split("·") if w.strip()]
                    i += 1
                items = []
                while i < n:
                    t = paragraphs[i]["text"].strip()
                    im = re.match(r"^-\s+(.*?)\s+→\s+(.*)$", t)
                    if not im:
                        break
                    items.append({"t": im.group(1).strip(), "cat": im.group(2).strip()})
                    i += 1
                cur_topic["questions"].append({
                    "type": "sort", "stem": stem, "cats": cats, "items": items,
                })
                continue
            elif qtype == "match":
                pairs = []
                while i < n:
                    t = paragraphs[i]["text"].strip()
                    pm = re.match(r"^\d+\)\s+(.*?)\s+→\s+(.*)$", t)
                    if not pm:
                        break
                    pairs.append({"l": pm.group(1).strip(), "r": pm.group(2).strip()})
                    i += 1
                cur_topic["questions"].append({
                    "type": "match", "stem": stem, "pairs": pairs,
                })
                continue
            elif qtype == "order":
                items = []
                while i < n:
                    t = paragraphs[i]["text"].strip()
                    om = re.match(r"^\d+\)\s+(.*)$", t)
                    if not om:
                        break
                    items.append(om.group(1).strip())
                    i += 1
                cur_topic["questions"].append({
                    "type": "order", "stem": stem, "items": items,
                })
                continue
            elif qtype == "dragmatch":
                pairs = []
                while i < n:
                    t = paragraphs[i]["text"].strip()
                    pm = re.match(r"^\d+\)\s+(.*?)\s+→\s+(.*)$", t)
                    if not pm:
                        break
                    pairs.append({"l": pm.group(1).strip(), "r": pm.group(2).strip()})
                    i += 1
                cur_topic["questions"].append({
                    "type": "dragmatch", "stem": stem, "pairs": pairs,
                })
                continue
            else:
                # tipo desconocido: seguir sin consumir más
                continue
        i += 1
    return topics


def main():
    if len(sys.argv) < 2:
        print("Uso: python3 extract_preguntas_docx.py archivo.docx [salida.json]", file=sys.stderr)
        sys.exit(1)
    docx_path = sys.argv[1]
    paragraphs = get_paragraphs(docx_path)
    topics = parse_topics(paragraphs)
    data = json.dumps(topics, ensure_ascii=False, indent=2)
    if len(sys.argv) > 2:
        with open(sys.argv[2], "w", encoding="utf-8") as f:
            f.write(data)
        print("OK", sys.argv[2], "temas:", len(topics))
    else:
        print(data)


if __name__ == "__main__":
    main()
