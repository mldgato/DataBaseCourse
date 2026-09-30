import json
import uuid

with open('/tmp/30_questions.json', 'r', encoding='utf-8') as f:
    questions_data = json.load(f)

# Base clipboard JSON structure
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
          "submitButtonText": "Enviar",
          "showAnimations": False,
          "skippable": False,
          "skipButtonText": "Saltar vídeo"
        },
        "override": {"checkButton": True},
        "texts": {
          "prevButton": "Pregunta anterior",
          "nextButton": "Pregunta siguiente",
          "finishButton": "Terminar",
          "submitButton": "Enviar",
          "textualProgress": "Pregunta: @current de @total preguntas",
          "jumpToQuestion": "Pregunta %d de %total",
          "questionLabel": "Pregunta",
          "readSpeakerProgress": "Pregunta @current de @total",
          "unansweredText": "No contestada",
          "answeredText": "Contestada",
          "currentQuestionText": "Pregunta actual",
          "navigationLabel": "Preguntas"
        }
      },
      "metadata": {
        "defaultLanguage": "es",
        "license": "U",
        "authors": [],
        "changes": [],
        "title": "Evaluación Objetiva"
      }
    }
  },
  "generic": "action"
}

h5p_questions = []
for q in questions_data:
    answers = []
    for opt in q["options"]:
        answers.append({
            "text": "<div>" + opt["text"] + "</div>",
            "correct": opt["correct"],
            "tipsAndFeedback": {
                "tip": "",
                "chosenFeedback": "",
                "notChosenFeedback": ""
            }
        })
        
    question_obj = {
      "params": {
        "question": "<p>" + q["question"] + "</p>",
        "media": {
          "type": {"params": {}},
          "disableImageZooming": False
        },
        "answers": answers,
        "overallFeedback": [{"from": 0, "to": 100}],
        "behaviour": {
          "enableRetry": True,
          "enableSolutionsButton": True,
          "enableCheckButton": True,
          "type": "auto" if not q.get("multi") else "multi",
          "singlePoint": False,
          "randomAnswers": True,
          "showSolutionsRequiresInput": True,
          "confirmCheckDialog": False,
          "confirmRetryDialog": False,
          "autoCheck": False,
          "passPercentage": 100,
          "showScorePoints": True
        },
        "UI": {
          "checkAnswerButton": "Comprobar",
          "submitAnswerButton": "Enviar",
          "showSolutionButton": "Mostrar solución",
          "tryAgainButton": "Intentar de nuevo",
          "tipsLabel": "Mostrar pista",
          "scoreBarLabel": "Has conseguido :num de un total de :total puntos",
          "tipAvailable": "Pista disponible",
          "feedbackAvailable": "Retroalimentación disponible",
          "readFeedback": "Leer retroalimentación",
          "wrongAnswer": "Respuesta incorrecta",
          "correctAnswer": "Respuesta correcta",
          "shouldCheck": "Debería haber sido marcada",
          "shouldNotCheck": "No debería haber sido marcada",
          "noInput": "Por favor responde antes de ver la solución",
          "a11yCheck": "Revisa tus respuestas. Las respuestas se marcarán como correcta, incorrecta o sin contestar.",
          "a11yShowSolution": "Mostrar la solución. La tarea se calificará con su solución correcta.",
          "a11yRetry": "Vuelve a intentar la tarea. Borra todas tus respuestas y empieza de nuevo."
        },
        "confirmCheck": {
          "header": "¿Terminar?",
          "body": "¿Seguro que quieres terminar ?",
          "cancelLabel": "Cancelar",
          "confirmLabel": "Terminar"
        },
        "confirmRetry": {
          "header": "¿Intentar de nuevo?",
          "body": "¿Seguro que quieres volver a intentarlo?",
          "cancelLabel": "Cancelar",
          "confirmLabel": "Confirmar"
        }
      },
      "library": "H5P.MultiChoice 1.16",
      "metadata": {
        "contentType": "Multiple Choice",
        "license": "U",
        "title": q["question"][:50],
        "authors": [],
        "changes": [],
        "extraTitle": q["question"][:50]
      },
      "subContentId": str(uuid.uuid4())
    }
    h5p_questions.append(question_obj)

clipboard["specific"]["action"]["params"]["questions"] = h5p_questions

with open('/tmp/h5p_injection.json', 'w', encoding='utf-8') as f:
    json.dump(clipboard, f, ensure_ascii=False)
