


let currentQuestionIndex = 0;
let score = 0;

const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const resultText = document.getElementById("result");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {

  resultText.innerHTML = "";

  const currentQuestion = questions[currentQuestionIndex];

  questionNumber.innerHTML =
    `Question ${ currentQuestion.questionNumber } of ${ questions.length } `;

  questionText.innerHTML = currentQuestion.question;

  optionsContainer.innerHTML = "";

  currentQuestion.answerOptions.forEach(option => {

    const button = document.createElement("div");

    button.classList.add("option");

    button.innerHTML = option.text;

    button.addEventListener("click", () => checkAnswer(button, option));

    optionsContainer.appendChild(button);

  });

}

function checkAnswer(selectedButton, selectedOption) {

  const allOptions = document.querySelectorAll(".option");

  allOptions.forEach(option => {
    option.style.pointerEvents = "none";
  });

  if(selectedOption.isCorrect) {

    selectedButton.classList.add("correct");

    resultText.innerHTML = "Correct!";
    score++;

  } else {

    selectedButton.classList.add("wrong");

    resultText.innerHTML =
      "Wrong! " + selectedOption.rationale;

    allOptions.forEach((btn, index) => {

      if(
        questions[currentQuestionIndex]
        .answerOptions[index]
        .isCorrect
      ) {
        btn.classList.add("correct");
      }

    });

  }

}

nextBtn.addEventListener("click", () => {

  currentQuestionIndex++;

  if(currentQuestionIndex < questions.length) {

    loadQuestion();

  } else {

    document.getElementById("quiz-box").innerHTML = `<h2>Your Score: ${score}/${questions.length}</h2>`;

  }

});

loadQuestion();

