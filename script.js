// ==========================================
// 1. SUPABASE CONNECTION
// ==========================================

const SUPABASE_URL =
    "https://sccpmygodajydjqdtppk.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_f6pp1DstBa3HrDsIh24ZCw_wIJCKtHy";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// ==========================================
// 2. QUIZ QUESTIONS
// ==========================================

const questions = [

    {
        text: "Have you ever heard of endometriosis?",
        type: "awareness"
    },

    {
        text: "Do you know anyone who has endometriosis?",
        type: "awareness"
    },

    {
        text: "Endometriosis is a condition that only affects women who menstruate.",

        type: "knowledge",

        correct: false,

        explanation:
            "Endometriosis is a chronic disease. Symptoms can occur outside menstruation, and the disease can remain active even after menopause.",

        source: "Becker et al. (2022) – ESHRE Endometriosis Guideline",

        url: "https://doi.org/10.1093/hropen/hoac009"
    },

    {
        text: "Endometriosis can occur outside the reproductive organs, including in the lungs.",

        type: "knowledge",

        correct: true,

        explanation:
            "In rare cases, endometriosis can affect the lungs, diaphragm and other structures in the chest. This is known as thoracic endometriosis.",

        source: "Nezhat et al. (2024) – Thoracic Endometriosis Syndrome",

        url: "https://doi.org/10.3390/jcm13247602"
    },

    {
        text: "Having painful periods can be a symptom of endometriosis.",

        type: "knowledge",

        correct: true,

        explanation:
            "Painful periods, medically known as dysmenorrhea, are a common symptom of endometriosis. Severe menstrual pain that interferes with everyday activities should not be dismissed as normal. However, painful periods can also have other causes.",

        source: "World Health Organization (2025) – Endometriosis",

        url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis"
    },
    {
    text: "Would you be interested in participating in a future study evaluating a new diagnostic test for endometriosis?",

    type: "research"
    }

];


// ==========================================
// 3. QUIZ STATE
// ==========================================

let currentQuestion = 0;
let answers = [];
let score = 0;
let submitting = false;


// ==========================================
// 4. HTML ELEMENTS
// ==========================================

const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const results = document.getElementById("results");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const positiveBtn = document.getElementById("positive-btn");
const negativeBtn = document.getElementById("negative-btn");
const maybeBtn =
    document.getElementById("maybe-btn");

const researchNotice =
    document.getElementById("research-notice");

const questionText = document.getElementById("question-text");
const questionNumber = document.getElementById("question-number");
const questionCategory = document.getElementById("question-category");

const progressBar = document.getElementById("progress-bar");

const feedback = document.getElementById("feedback");
const feedbackStatus = document.getElementById("feedback-status");

const correctAnswer = document.getElementById("correct-answer");
const explanation = document.getElementById("explanation");
const scientificSource = document.getElementById("scientific-source");

const finalScore = document.getElementById("final-score");
const errorMessage = document.getElementById("error-message");


// ==========================================
// 5. START QUIZ
// ==========================================

function startQuiz() {

    currentQuestion = 0;
    answers = [];
    score = 0;
    submitting = false;

    intro.hidden = true;
    results.hidden = true;
    quiz.hidden = false;

    showQuestion();
}


// ==========================================
// 6. DISPLAY QUESTION
// ==========================================

function showQuestion() {

    const question = questions[currentQuestion];

    questionText.textContent = question.text;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionCategory.textContent =
        question.type === "awareness"
            ? "General awareness"
            : "True or False";

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    positiveBtn.textContent =
        question.type === "awareness" ? "Yes" : "True";

    negativeBtn.textContent =
        question.type === "awareness" ? "No" : "False";

    positiveBtn.disabled = false;
    negativeBtn.disabled = false;

    positiveBtn.className = "answer-btn";
    negativeBtn.className = "answer-btn";

    feedback.className = "";
    feedback.hidden = true;

    nextBtn.hidden = true;
    nextBtn.disabled = false;

    errorMessage.textContent = "";
}


// ==========================================
// 7. PROCESS ANSWER
// ==========================================

function selectAnswer(answer) {

    // Prevent answering the same question twice
    if (answers.length > currentQuestion) {
        return;
    }

    const question = questions[currentQuestion];

    answers.push(answer);

    // Awareness questions have no correct answer
    if (question.type === "awareness") {

        currentQuestion++;
        showQuestion();
        return;
    }

    // Knowledge questions
    positiveBtn.disabled = true;
    negativeBtn.disabled = true;

    const isCorrect = answer === question.correct;

    if (isCorrect) {
        score++;
    }

    const selectedButton =
        answer ? positiveBtn : negativeBtn;

    selectedButton.classList.add(
        isCorrect
            ? "selected-correct"
            : "selected-incorrect"
    );

    feedback.className =
        isCorrect ? "correct" : "incorrect";

    feedbackStatus.textContent =
        isCorrect ? "Correct!" : "Not quite!";

    correctAnswer.textContent =
        `The correct answer is ${
            question.correct ? "True" : "False"
        }.`;

    explanation.textContent = question.explanation;

    scientificSource.textContent =
        question.source;

    scientificSource.href = question.url;

    feedback.hidden = false;

    nextBtn.hidden = false;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "See my results"
            : "Next question";
}


// ==========================================
// 8. SAVE ANSWERS TO SUPABASE
// ==========================================

async function saveResponses() {

    const { error } = await db
        .from("quiz_responses_v2")
        .insert({

            q1: answers[0],
            q2: answers[1],
            q3: answers[2],
            q4: answers[3],
            q5: answers[4]

        });

    if (error) {
        throw error;
    }
}


// ==========================================
// 9. NEXT QUESTION OR SUBMIT
// ==========================================

async function nextQuestion() {

    if (submitting) {
        return;
    }

    if (answers.length !== currentQuestion + 1) {
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        showQuestion();
        return;
    }

    submitting = true;

    nextBtn.disabled = true;
    nextBtn.textContent = "Saving responses...";

    errorMessage.textContent = "";

    try {

        await saveResponses();

        showResults();

    } catch (error) {

        console.error("Supabase error:", error);

        errorMessage.textContent =
            "Your responses could not be saved. Please try again.";

        nextBtn.disabled = false;
        nextBtn.textContent = "Try again";

    } finally {

        submitting = false;

    }
}


// ==========================================
// 10. DISPLAY FINAL RESULTS
// ==========================================

function showResults() {

    quiz.hidden = true;
    results.hidden = false;

    finalScore.textContent = `${score}/3`;

}


// ==========================================
// 11. BUTTON EVENT LISTENERS
// ==========================================

startBtn.addEventListener("click", startQuiz);

positiveBtn.addEventListener("click", function() {
    selectAnswer(true);
});

negativeBtn.addEventListener("click", function() {
    selectAnswer(false);
});

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", function() {
    results.hidden = true;
    intro.hidden = false;
});
