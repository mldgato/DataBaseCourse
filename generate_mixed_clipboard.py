import json
import uuid

with open('/tmp/15_mixed_questions.json', 'r', encoding='utf-8') as f:
    questions_data = json.load(f)

clipboard = {
  "specific": {
    "action": {
      "library": "H5P.QuestionSet 1.20",
      "params": {
        "introPage": {
          "showIntroPage": False,
          "startButtonText": "Iniciar prueba",
          "introduction": ""
        },
        "progressType": "dots",
        "passPercentage": 50,
        "questions": [],
        "disableBackwardsNavigation": False,
        "randomQuestions": False,
        "endGame": {
          "showResultPage": True,
          "showSolutionButton": True,
          "showRetryButton": True,
          "noResultMessage": "Terminado",
          "message": "Tu resultado:",
          "scoreBarLabel": "Has conseguido @finals de @totals puntos",
          "overallFeedback": [{"from": 0, "to": 100}],
          "solutionButtonText": "Mostrar solución",
          "retryButtonText": "Intentar de nuevo",
          "finishButtonText": "Terminar",
          "submitButtonText": "Enviar"
        },
        "override": {"checkButton": True}
      },
      "metadata": {
        "defaultLanguage": "es",
        "license": "U",
        "title": "Evaluación Objetiva"
      }
    }
  },
  "generic": "action"
}

h5p_questions = []
for q in questions_data:
    if q["type"] == "multiple_choice":
        answers = []
        for opt in q["options"]:
            answers.append({
                "text": "<div>" + opt["text"] + "</div>",
                "correct": opt["correct"],
                "tipsAndFeedback": {"tip": "", "chosenFeedback": "", "notChosenFeedback": ""}
            })
            
        question_obj = {
          "params": {
            "question": "<p>" + q["question"] + "</p>",
            "media": {"type": {"params": {}}, "disableImageZooming": False},
            "answers": answers,
            "overallFeedback": [{"from": 0, "to": 100}],
            "behaviour": {
              "enableRetry": True,
              "enableSolutionsButton": True,
              "enableCheckButton": True,
              "type": "auto" if not q.get("multi") else "multi",
              "singlePoint": False,
              "randomAnswers": True,
              "showSolutionsRequiresInput": True
            },
            "UI": {
              "checkAnswerButton": "Comprobar",
              "submitAnswerButton": "Enviar",
              "showSolutionButton": "Mostrar solución",
              "tryAgainButton": "Intentar de nuevo",
              "tipsLabel": "Mostrar pista"
            }
          },
          "library": "H5P.MultiChoice 1.16",
          "metadata": {
            "contentType": "Multiple Choice",
            "title": q["question"][:50]
          },
          "subContentId": str(uuid.uuid4())
        }
        h5p_questions.append(question_obj)
        
    elif q["type"] == "drag_text":
        question_obj = {
          "params": {
            "taskDescription": "<p>" + q["question"] + "</p>",
            "textField": "<p>" + q["textField"] + "</p>",
            "overallFeedback": [{"from": 0, "to": 100}],
            "behaviour": {
              "enableRetry": True,
              "enableSolutionsButton": True,
              "enableCheckButton": True,
              "instantFeedback": False
            }
          },
          "library": "H5P.DragText 1.10",
          "metadata": {
            "contentType": "Drag the Words",
            "title": q["question"][:50]
          },
          "subContentId": str(uuid.uuid4())
        }
        h5p_questions.append(question_obj)

clipboard["specific"]["action"]["params"]["questions"] = h5p_questions

with open('/tmp/h5p_injection_mixed.json', 'w', encoding='utf-8') as f:
    json.dump(clipboard, f, ensure_ascii=False)
