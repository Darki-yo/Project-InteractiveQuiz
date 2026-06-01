// the list of questions within keys and variables
const questions = [
  {
    number: "Question One!",
    question: "When rolling initiative for battle, which dice do you roll?",
    answers: ["d20", "d10", "d6"],
    correct: "d20",
    explanation: "Initiative is rolled using a d20. You then add your Dexterity modifier."
  },
  {
    number: "Question Two!",
    question: "On a character sheet, what does 'CHA' stand for?",
    answers: ["Class", "Charisma", "Champion"],
    correct: "Charisma",
    explanation: "CHA is the abbreviation for Charisma, one of the six ability scores."
  },
  {
    number: "Question Three!",
    question: "What does a character's armor class mean?",
    answers: ["It's how protected a character is against an attack", "It's how much armor a character is wearing", "It's a character's ability to protect another one"],
    correct: "It's how protected a character is against an attack",
    explanation: "Armor Class represents how difficult it is for an enemy to land an attack on you. The higher your AC, the better your defense."
  },
  {
    number: "Question Four!",
    question: "What does a character's armor class mean?",
    answers: ["It's how protected a character is against an attack", "It's how much armor a character is wearing", "It's a character's ability to protect another one"],
    correct: "It's how protected a character is against an attack",
    explanation: "Armor Class represents how difficult it is for an enemy to land an attack on you. The higher your AC, the better your defense."
  }
  
]

// Shows which question were on
let currentQuestion = 0
// shows how many points we gain
let score = 0
// makes it so that we can answer the next question the same
let answered = false

// changes color or crosses the right and wrong questions
function styleButton(btn) {
    const q = questions[currentQuestion]
    if (btn.textContent === q.correct) {
        btn.style.backgroundColor = "limegreen"
    } else {
        btn.style.textDecoration = "line-through"
        btn.style.opacity = "0.5"
  }
}
// activates when you click an answer
function checkAnswer(answer) {
    if (answered) return
    answered = true
    const q = questions[currentQuestion]
    const buttons = document.querySelectorAll(".answer")
    buttons.forEach(styleButton)
    if (answer === q.correct) {
        score++
    }
    document.getElementById("explanation").innerHTML =
    `<strong>Explanation:</strong><br>${q.explanation}`
    document.getElementById("continuebutton").style.display = "inline-block"
}
// skapar nya svar knappar att clicka på
function createAnswerButton(answer) {
    const button = document.createElement("button")
    button.textContent = answer
    button.classList.add("answer")
    button.addEventListener("click", function () {
        checkAnswer(answer)
    })
    document.getElementById("answers").appendChild(button)
}
// hämtar frågorna från min library hit
function loadQuestion() {
    answered = false
    document.getElementById("explanation").innerHTML = ""
    document.getElementById("continuebutton").style.display = "none"
    const q = questions[currentQuestion]
    document.getElementById("questionNumber").textContent = q.number
    document.getElementById("questionText").textContent = q.question
    const answersDiv = document.getElementById("answers")
    answersDiv.innerHTML = ""
    q.answers.forEach(createAnswerButton)
}
// skapar knappen för att fortsätta till nästa fråga efter man har valt ett svar
document.getElementById("continuebutton").addEventListener("click", function () {
    currentQuestion++
    if (currentQuestion >= questions.length) {
      document.body.innerHTML = `
        <h1>Quiz Complete!</h1>
        <h2>You scored ${score}/${questions.length}</h2>
        `
        return
    }
    loadQuestion()
})
loadQuestion()

