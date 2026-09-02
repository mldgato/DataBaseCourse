# -*- coding: utf-8 -*-
import re, os, json

CURSO="/Users/mldgato/Library/CloudStorage/OneDrive-Personal/Curso ITS Base de Datos"
SRC=CURSO+"/_fuente-assets"
U1=CURSO+"/Unidad 1 - Diseño de Bases de Datos"
ACT=U1+"/Actividades"

def read(p):
    with open(p, encoding="utf-8") as f: return f.read()

ASSETS={n:read(SRC+"/"+n) for n in
        ["estilos.css","xperienceed.js","deck.js","quiz.js","sql-ui.js","motor-sql.js","datos.js"]}

REG=[
 ("1.0.1-datos-vs-informacion","1.0.1","Datos frente a información"),
 ("1.0.2-hoja-de-calculo-a-bd","1.0.2","De la hoja de cálculo a la base de datos"),
 ("1.0.3-tipos-de-bases-de-datos","1.0.3","Tipos de bases de datos"),
 ("1.0.4-dbms-cliente-servidor","1.0.4","El DBMS y el modelo cliente/servidor"),
 ("1.0.5-familias-sql","1.0.5","Familias de comandos SQL"),
 ("1.0.6-entorno-de-practica","1.0.6","Preparar el entorno de práctica"),
 ("1.1.1-entidades","1.1.1","Entidades"),
 ("1.1.2-registros-filas","1.1.2","Registros y filas"),
 ("1.1.3-campos-columnas","1.1.3","Campos y columnas"),
 ("1.1.4-taller-de-diseno","1.1.4","Taller de diseño"),
 ("1.2.1-clave-primaria","1.2.1","Clave primaria"),
 ("1.2.2-naturales-vs-sustitutas","1.2.2","Claves naturales y sustitutas"),
 ("1.2.3-claves-compuestas","1.2.3","Claves compuestas"),
 ("1.2.4-elegir-clave-primaria","1.2.4","Elegir la clave primaria"),
 ("1.3.1-que-son-tipos-de-datos","1.3.1","Qué son los tipos de datos"),
 ("1.3.2-tipos-de-texto","1.3.2","Tipos de texto"),
 ("1.3.3-tipos-numericos","1.3.3","Tipos numéricos"),
 ("1.3.4-fecha-y-hora","1.3.4","Fecha y hora"),
 ("1.3.5-booleanos","1.3.5","Valores booleanos"),
 ("1.3.6-elegir-el-tipo","1.3.6","Elegir el tipo de dato"),
]

def build(slug, code, title):
    txt=read(ACT+"/"+slug+"/index.html")
    # inline <style> del head (algunas actividades tienen estilos propios)
    head_style=""
    m=re.search(r'<head>(.*?)</head>', txt, re.S)
    hs=re.search(r'<style>(.*?)</style>', m.group(1), re.S) if m else None
    if hs: head_style="\n"+hs.group(1).strip()
    # body
    body=re.search(r'<body>(.*?)</body>', txt, re.S).group(1)
    # markup = todo hasta el primer <script
    cut=body.find("<script")
    markup=body[:cut].strip()
    # inline config = último <script> SIN src
    inlines=re.findall(r'<script>(.*?)</script>', txt, re.S)
    config=inlines[-1].strip() if inlines else ""
    # qué assets usa
    use_sql   = 'assets/motor-sql.js' in txt
    use_datos = 'assets/datos.js' in txt
    use_ui    = 'assets/sql-ui.js' in txt
    use_quiz  = 'assets/quiz.js' in txt

    parts=[]
    parts.append("<!DOCTYPE html>")
    parts.append('<html lang="es">')
    parts.append("<head>")
    parts.append('<meta charset="UTF-8">')
    parts.append('<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">')
    parts.append("<title>"+title+"</title>")
    parts.append("<style>\n"+ASSETS["estilos.css"].strip()+head_style+"\n</style>")
    parts.append("</head>")
    parts.append("<body>")
    parts.append(markup)
    parts.append("<script>\n"+ASSETS["xperienceed.js"].strip()+"\n</script>")
    if use_sql:   parts.append("<script>\n"+ASSETS["motor-sql.js"].strip()+"\n</script>")
    if use_datos: parts.append("<script>\n"+ASSETS["datos.js"].strip()+"\n</script>")
    if use_ui:    parts.append("<script>\n"+ASSETS["sql-ui.js"].strip()+"\n</script>")
    if use_quiz:  parts.append("<script>\n"+ASSETS["quiz.js"].strip()+"\n</script>")
    parts.append("<script>\n"+ASSETS["deck.js"].strip()+"\n</script>")
    initline='window.Xp.init({id:"its-bd-'+code+'", title:'+json.dumps(title, ensure_ascii=False)+'});'
    parts.append("<script>\n"+initline+"\n"+config+"\n</script>")
    parts.append("</body>")
    parts.append("</html>")
    out="\n".join(parts)+"\n"

    fname_title=title.replace("/", "-")
    dest=ACT+"/"+code+" "+fname_title+".html"
    with open(dest,"w",encoding="utf-8") as f: f.write(out)
    return dest, len(out), (use_sql,use_ui,use_quiz)

for slug,code,title in REG:
    dest,n,flags=build(slug,code,title)
    print("OK", os.path.basename(dest), "%dKB"%(n//1024), "sql" if flags[0] else "", "quiz" if flags[2] else "")
print("TOTAL:", len(REG), "archivos únicos generados")
