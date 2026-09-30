import re
import json
import uuid
import random

with open('/tmp/all_questions_raw.txt', 'r', encoding='utf-8') as f:
    text = f.read()

parts = re.split(r'Pregunta \d+\.', text)
single_choice = []
multi_choice = []
drag_drop = []

for p in parts[1:]:
    lines = [line.strip() for line in p.strip().split('\n') if line.strip()]
    if not lines: continue
    
    q_text = lines[0]
    q_type_line = lines[1] if len(lines) > 1 else ""
    
    if "Opción múltiple" in q_type_line or "Selección múltiple" in q_type_line:
        options = []
        is_multi = "varias respuestas" in q_type_line
        
        for line in lines[2:]:
            if re.match(r'^[a-z]\)', line):
                is_correct = "respuesta correcta" in line.lower()
                opt_text = re.sub(r'\s*\(respuesta correcta\)\s*', '', line, flags=re.IGNORECASE)
                opt_text = re.sub(r'^[a-z]\)\s*', '', opt_text).strip()
                options.append({"text": opt_text, "correct": is_correct})
        
        if options and any(o["correct"] for o in options):
            q_obj = {
                "type": "multiple_choice",
                "question": q_text,
                "options": options,
                "multi": is_multi
            }
            if is_multi: multi_choice.append(q_obj)
            else: single_choice.append(q_obj)

    elif "Arrastrar y soltar" in q_type_line:
        # Paragraph is lines[2]
        # Respuestas is the last line or second to last
        paragraph = ""
        respuestas_str = ""
        for i in range(2, len(lines)):
            if lines[i].startswith("Respuestas:"):
                respuestas_str = lines[i]
            elif not lines[i].startswith("Banco de palabras:"):
                if not respuestas_str:
                    paragraph += lines[i] + " "
        
        # parse Respuestas: (1) dato (2) información
        # e.g. Respuestas:  (1) dato    (2) información    (3) base de datos
        if respuestas_str:
            matches = re.findall(r'\((\d+)\)\s+([^\(]+)', respuestas_str)
            for m in matches:
                num = m[0]
                ans = m[1].strip()
                paragraph = re.sub(rf'______\({num}\)', f'*{ans}*', paragraph)
            
            drag_drop.append({
                "type": "drag_text",
                "question": q_text,
                "textField": paragraph.strip()
            })

# Select 5 of each (or pad if not enough)
selected = []
random.seed(42) # For reproducible selection
selected.extend(random.sample(single_choice, min(5, len(single_choice))))
selected.extend(random.sample(multi_choice, min(5, len(multi_choice))))
selected.extend(random.sample(drag_drop, min(5, len(drag_drop))))

with open('/tmp/15_mixed_questions.json', 'w', encoding='utf-8') as f:
    json.dump(selected, f, ensure_ascii=False, indent=2)

print(f"Extracted {len(selected)} mixed questions: {len([q for q in selected if q['type'] == 'multiple_choice'])} MC, {len([q for q in selected if q['type'] == 'drag_text'])} DragText")
