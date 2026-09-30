import re
import json

with open('/tmp/all_questions_raw.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Split by "Pregunta "
parts = re.split(r'Pregunta \d+\.', text)
questions = []

for p in parts[1:]:
    # First line is usually the question text
    lines = [line.strip() for line in p.strip().split('\n') if line.strip()]
    if not lines: continue
    
    q_text = lines[0]
    q_type_line = lines[1] if len(lines) > 1 else ""
    
    if "Opción múltiple" in q_type_line or "Selección múltiple" in q_type_line or "Verdadero" in q_type_line:
        options = []
        is_multi = "varias respuestas" in q_type_line
        
        # Parse options: start with a) b) c) d)
        for line in lines[2:]:
            if re.match(r'^[a-z]\)', line):
                is_correct = "respuesta correcta" in line.lower()
                # Clean up option text
                opt_text = re.sub(r'\s*\(respuesta correcta\)\s*', '', line, flags=re.IGNORECASE)
                opt_text = re.sub(r'^[a-z]\)\s*', '', opt_text).strip()
                options.append({"text": opt_text, "correct": is_correct})
        
        if options and any(o["correct"] for o in options):
            questions.append({
                "type": "multiple_choice",
                "question": q_text,
                "options": options,
                "multi": is_multi
            })
            if len(questions) == 30:
                break

with open('/tmp/30_questions.json', 'w', encoding='utf-8') as f:
    json.dump(questions, f, ensure_ascii=False, indent=2)

print(f"Extracted {len(questions)} questions")
