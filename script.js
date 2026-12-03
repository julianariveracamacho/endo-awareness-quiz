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
