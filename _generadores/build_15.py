# -*- coding: utf-8 -*-
# Inliner para las actividades de la Lección 1.5 (modular -> archivo único).
import re, os, json

CURSO="/Users/mldgato/Library/CloudStorage/OneDrive-Personal/Curso ITS Base de Datos"
SRC=CURSO+"/_fuente-assets"
ACT=CURSO+"/Unidad 1 - Diseño de Bases de Datos/Actividades"

def read(p):
    with open(p, encoding="utf-8") as f: return f.read()

ASSETS={n:read(SRC+"/"+n) for n in
        ["estilos.css","xperienceed.js","deck.js","quiz.js","sql-ui.js","motor-sql.js","datos.js"]}

REG=[
 ("1.5.1-por-que-normalizar","1.5.1","¿Por qué normalizar?"),
 ("1.5.2-primera-forma-normal","1.5.2","Primera Forma Normal (1FN)"),
 ("1.5.3-segunda-forma-normal","1.5.3","Segunda Forma Normal (2FN)"),
 ("1.5.4-tercera-forma-normal","1.5.4","Tercera Forma Normal (3FN)"),
 ("1.5.5-taller-normalizacion","1.5.5","Taller de normalización"),
]

def build(slug, code, title):
    txt=read(ACT+"/"+slug+"/index.html")
    head_style=""
    m=re.search(r'<head>(.*?)</head>', txt, re.S)
    hs=re.search(r'<style>(.*?)</style>', m.group(1), re.S) if m else None
    if hs: head_style="\n"+hs.group(1).strip()
    body=re.search(r'<body>(.*?)</body>', txt, re.S).group(1)
    cut=body.find("<script")
    markup=body[:cut].strip()
    inlines=re.findall(r'<script>(.*?)</script>', txt, re.S)
    config=inlines[-1].strip() if inlines else ""
    use_sql   = 'assets/motor-sql.js' in txt
    use_datos = 'assets/datos.js' in txt
    use_ui    = 'assets/sql-ui.js' in txt
    use_quiz  = 'assets/quiz.js' in txt

    p=[]
    p.append("<!DOCTYPE html>"); p.append('<html lang="es">'); p.append("<head>")
    p.append('<meta charset="UTF-8">')
    p.append('<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">')
    p.append("<title>"+title+"</title>")
    p.append("<style>\n"+ASSETS["estilos.css"].strip()+head_style+"\n</style>")
    p.append("</head>"); p.append("<body>"); p.append(markup)
    p.append("<script>\n"+ASSETS["xperienceed.js"].strip()+"\n</script>")
    if use_sql:   p.append("<script>\n"+ASSETS["motor-sql.js"].strip()+"\n</script>")
    if use_datos: p.append("<script>\n"+ASSETS["datos.js"].strip()+"\n</script>")
    if use_ui:    p.append("<script>\n"+ASSETS["sql-ui.js"].strip()+"\n</script>")
    if use_quiz:  p.append("<script>\n"+ASSETS["quiz.js"].strip()+"\n</script>")
    p.append("<script>\n"+ASSETS["deck.js"].strip()+"\n</script>")
    initline='window.Xp.init({id:"its-bd-'+code+'", title:'+json.dumps(title, ensure_ascii=False)+'});'
    p.append("<script>\n"+initline+"\n"+config+"\n</script>")
    p.append("</body>"); p.append("</html>")
    out="\n".join(p)+"\n"
    dest=ACT+"/"+code+" "+title.replace("/", "-")+".html"
    with open(dest,"w",encoding="utf-8") as f: f.write(out)
    return dest, len(out), use_quiz, use_sql

for slug,code,title in REG:
    dest,n,q,s=build(slug,code,title)
    print("OK", os.path.basename(dest), "%dKB"%(n//1024), "quiz" if q else "", "sql" if s else "")
