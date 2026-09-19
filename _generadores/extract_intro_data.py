#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Extrae Descripción/Objetivos/Palabras clave de cada 'Lección X.Y - Introducción.html'
ya generado, y el título de cada lección del Temario, para armar la actividad de
repaso interactiva (QuizMatch) por lección."""
import json
import re
import os
from html.parser import HTMLParser

ROOT = "/Users/mldgato/Library/CloudStorage/OneDrive-Personal/DataBaseCourse"

UNITS = {
    "1": ("I", "Diseño de Bases de Datos", "Unidad 1 - Diseño de Bases de Datos"),
    "2": ("II", "Gestión de Objetos con DDL", "Unidad 2 - Gestión de Objetos con DDL"),
    "3": ("III", "Recuperación de Datos", "Unidad 3 - Recuperación de Datos"),
    "4": ("IV", "Manipulación de Datos con DML", "Unidad 4 - Manipulación de Datos con DML"),
    "5": ("V", "Solución de Problemas", "Unidad 5 - Solución de Problemas"),
}

LESSONS = [
    "1.0", "1.1", "1.2", "1.3", "1.4", "1.5", "1.6",
    "2.1", "2.2", "2.3", "2.4",
    "3.1", "3.2", "3.3",
    "4.1", "4.2", "4.3",
    "5.1", "5.2", "5.3",
]


class IntroParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.section = None
        self.stack = []  # list of [tag, buffer]
        self.intro = None
        self.objectives = []
        self.td_texts = []

    def handle_starttag(self, tag, attrs):
        if tag in ("h3", "p", "li", "td", "th"):
            self.stack.append([tag, ""])

    def handle_data(self, data):
        if self.stack:
            self.stack[-1][1] += data

    def handle_endtag(self, tag):
        if not self.stack or self.stack[-1][0] != tag:
            return
        t, text = self.stack.pop()
        text = re.sub(r"\s+", " ", text).strip()
        if t == "h3":
            if "Descripción de la lección" in text:
                self.section = "descripcion"
            elif "Objetivos generales" in text:
                self.section = "objetivos"
            elif "Palabras clave" in text:
                self.section = "palabras"
            else:
                self.section = None
        elif t == "p":
            if self.section == "descripcion" and self.intro is None:
                self.intro = text
        elif t == "li":
            if self.section == "objetivos":
                self.objectives.append(text)
        elif t == "td":
            if self.section == "palabras":
                self.td_texts.append(text)

    def keywords(self):
        pairs = []
        for i in range(0, len(self.td_texts) - 1, 2):
            pairs.append({"t": self.td_texts[i], "d": self.td_texts[i + 1]})
        return pairs


def extract_titles():
    path = os.path.join(ROOT, "Temario-Curso-ITS-Databases.md")
    text = open(path, encoding="utf-8").read()
    titles = {}
    for m in re.finditer(r"^### Lección (\d\.\d) — (.+)$", text, re.M):
        code, title = m.group(1), m.group(2)
        title = re.sub(r"\s*\(ITS[^)]*\)\s*$", "", title).strip()
        titles[code] = title
    return titles


def main():
    titles = extract_titles()
    result = {}
    for code in LESSONS:
        unit_num = code.split(".")[0]
        roman, unit_title, unit_folder = UNITS[unit_num]
        intro_path = os.path.join(ROOT, unit_folder, "Contenido HTML", f"Lección {code} - Introducción.html")
        html = open(intro_path, encoding="utf-8").read()
        p = IntroParser()
        p.feed(html)
        kws = p.keywords()
        result[code] = {
            "title": titles.get(code, code),
            "unit_roman": roman,
            "unit_title": unit_title,
            "unit_folder": unit_folder,
            "intro": p.intro,
            "objectives": p.objectives,
            "keywords": kws,
        }
        print(code, "->", titles.get(code, "???"), "| objs:", len(p.objectives), "| kws:", len(kws))

    out_path = os.path.join(os.path.dirname(__file__), "intro_data.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
    print("\nSaved to", out_path)


if __name__ == "__main__":
    main()
