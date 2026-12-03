const SUPABASE_URL =
    "https://sccpmygodajydjqdtppk.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_f6pp1DstBa3HrDsIh24ZCw_wIJCKtHy";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

async function submitQuiz(answers) {
    const { error } = await db
        .from("quiz_responses")
        .insert({
            q1: answers[0],
            q2: answers[1],
            q3: answers[2],
            q4: answers[3],
            q5: answers[4]
        });

    if (error) {
        console.error(error);
        return false;
    }

    return true;
}

const correctAnswers = [
    false, true, true, false, false
];

document.getElementById("quiz")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const form = event.target;
        const button = form.querySelector("button");
        const formData = new FormData(form);

        const answers = [1, 2, 3, 4, 5].map(
            i => formData.get("q" + i) === "true"
        );

        button.disabled = true;
        button.textContent = "Submitting...";

        try {
            const success = await submitQuiz(answers);

            if (!success) {
                throw new Error("Submission failed");
            }

            const score = answers.filter(
                (answer, i) => answer === correctAnswers[i]
            ).length;

            document.getElementById("result").innerHTML =
                `<h2>Your score: ${score}/5</h2>
                 <p>Correct answers:</p>
                 <ol>
                    <li>False</li>
                    <li>True</li>
                    <li>True</li>
                    <li>False</li>
                    <li>False</li>
                 </ol>
                 <p>Thank you for participating!</p>`;

            form.hidden = true;

        } catch (error) {
            document.getElementById("result").textContent =
                "Submission failed. Please try again.";

            button.disabled = false;
            button.textContent = "Submit answers";
        }
    });
