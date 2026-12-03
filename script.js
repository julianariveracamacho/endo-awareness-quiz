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
        text: "Interested in participating in future endometriosis diagnostic studies?",
    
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
let quizSaved = false;
let contactSaved = false;


// ==========================================
// 4. HTML ELEMENTS
// ==========================================

// ==========================================
// 4. HTML ELEMENTS
// ==========================================

// Main sections
const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const results = document.getElementById("results");

// Navigation buttons
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

// Quiz answer buttons
const answerButtons = document.getElementById("answer-buttons");
const positiveBtn = document.getElementById("positive-btn");
const negativeBtn = document.getElementById("negative-btn");

// Optional research registration
const researchForm = document.getElementById("research-form");
const researchEmail = document.getElementById("research-email");
const contactConsent = document.getElementById("contact-consent");
const registerBtn = document.getElementById("register-btn");
const skipBtn = document.getElementById("skip-btn");

// Question information
const questionText = document.getElementById("question-text");
const questionNumber = document.getElementById("question-number");
const questionCategory = document.getElementById("question-category");

// Progress bar
const progressBar = document.getElementById("progress-bar");

// Scientific feedback
const feedback = document.getElementById("feedback");
const feedbackStatus = document.getElementById("feedback-status");
const correctAnswer = document.getElementById("correct-answer");
const explanation = document.getElementById("explanation");
const scientificSource = document.getElementById("scientific-source");

// Final results and error handling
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
    quizSaved = false;
    contactSaved = false;

    researchEmail.value = "";
    contactConsent.checked = false;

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

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    feedback.hidden = true;
    feedback.className = "";

    nextBtn.hidden = true;
    nextBtn.disabled = false;

    errorMessage.textContent = "";

    // Questions 1–5

    answerButtons.hidden = false;
    researchForm.hidden = true;

    questionCategory.textContent =
        question.type === "awareness"
            ? "General awareness"
            : "True or False";

    positiveBtn.textContent =
        question.type === "awareness" ? "Yes" : "True";

    negativeBtn.textContent =
        question.type === "awareness" ? "No" : "False";

    positiveBtn.disabled = false;
    negativeBtn.disabled = false;

    positiveBtn.className = "answer-btn";
    negativeBtn.className = "answer-btn";
    
    // Question 6: Show email registration directly

    if (question.type === "research") {

        questionCategory.textContent = "Future research";

        answerButtons.hidden = true;
        researchForm.hidden = false;

        researchEmail.disabled = false;
        contactConsent.disabled = false;
        skipBtn.disabled = false;

        registerBtn.textContent =
            "Register interest and finish quiz";

        skipBtn.textContent =
            "Skip and see my results";

        validateRegistration();

        return;
    }
}

// ==========================================
// 7. PROCESS ANSWER
// ==========================================

function selectAnswer(answer) {

    if (answers.length > currentQuestion) {
        return;
    }

    const question = questions[currentQuestion];

    if (question.type === "research") {
        return;
    }

    answers.push(answer);

    // General awareness questions

    if (question.type === "awareness") {

        currentQuestion++;
        showQuestion();

        return;
    }

    // Scientific knowledge questions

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

    scientificSource.textContent = question.source;
    scientificSource.href = question.url;

    feedback.hidden = false;

    nextBtn.hidden = false;
    nextBtn.textContent = "Next question";
}

// ==========================================
// 8. SAVE ANSWERS TO SUPABASE
// ==========================================

async function saveResponses() {

    // Avoid saving the quiz twice during a retry

    if (quizSaved) {
        return;
    }

    if (answers.length !== 5) {
        throw new Error("Incomplete quiz");
    }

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

    quizSaved = true;
}
// ==========================================
// 9. NEXT QUESTION OR SUBMIT
// ==========================================

function validateRegistration() {

    const email = researchEmail.value.trim();

    const validEmail =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        && email.length <= 254;

    registerBtn.disabled =
        !validEmail ||
        !contactConsent.checked ||
        submitting;
}
// ==========================================
// 10. Contact Question
// ==========================================

async function saveResearchContact() {

    if (contactSaved) {
        return;
    }

    const email = researchEmail.value.trim();

    if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        email.length > 254 ||
        !contactConsent.checked
    ) {
        throw new Error("Invalid email or missing consent");
    }

    const { error } = await db
        .from("research_contacts")
        .insert({

            email: email,
            consent: true

        });

    if (error) {
        throw error;
    }

    contactSaved = true;
}

// ==========================================
// 11. Next Question
// ==========================================

function nextQuestion() {

    if (submitting) {
        return;
    }

    if (answers.length !== currentQuestion + 1) {
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        showQuestion();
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
// 10. Final submition
// ==========================================
async function finishQuiz(registerContact = false) {

    if (submitting) {
        return;
    }

    if (registerContact && registerBtn.disabled) {
        return;
    }

    submitting = true;

    registerBtn.disabled = true;
    skipBtn.disabled = true;
    researchEmail.disabled = true;
    contactConsent.disabled = true;

    errorMessage.textContent = "";

    if (registerContact) {
        registerBtn.textContent = "Registering...";
    } else {
        skipBtn.textContent = "Saving responses...";
    }

    try {

        // Always save questionnaire responses

        await saveResponses();

        // Save contact details only when requested

        if (registerContact) {
            await saveResearchContact();
        }

        researchEmail.value = "";
        contactConsent.checked = false;

        showResults();

    } catch (error) {

        console.error("Submission error:", error);

        if (quizSaved && registerContact) {

            errorMessage.textContent =
                "Your quiz answers were saved, but your email registration failed. Please try again or skip registration.";

        } else {

            errorMessage.textContent =
                "Your responses could not be saved. Please try again.";
        }

    } finally {

        submitting = false;

        researchEmail.disabled = false;
        contactConsent.disabled = false;
        skipBtn.disabled = false;

        registerBtn.textContent =
            "Register interest and finish quiz";

        skipBtn.textContent =
            "Skip and see my results";

        validateRegistration();
    }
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

researchEmail.addEventListener(
    "input",
    validateRegistration
);

contactConsent.addEventListener(
    "change",
    validateRegistration
);

registerBtn.addEventListener("click", function() {
    finishQuiz(true);
});

skipBtn.addEventListener("click", function() {
    finishQuiz(false);
});

restartBtn.addEventListener("click", function() {

    results.hidden = true;
    intro.hidden = false;

});
