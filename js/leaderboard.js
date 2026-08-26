// =========================================
// MATHTYPE - GLOBAL LEADERBOARD
// =========================================


// =========================================
// SUPABASE CONNECTION
// =========================================

const SUPABASE_URL =
    "https://bwbskrsmfujbwudrjaqm.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_0qYcx1I-JB15RBvOu-mGPQ_in4DcS--";


const mathtypeSupabase =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );


// =========================================
// SAVE SCORE
// =========================================

async function saveScore(name, score) {

    try {

        const { error } =
            await mathtypeSupabase
                .from("leaderboard")
                .insert([
                    {
                        name: name,
                        score: Number(
                            score.toFixed(1)
                        )
                    }
                ]);


        if (error) {

            console.error(
                "SUPABASE SAVE ERROR:",
                error
            );

            return false;

        }


        console.log(
            "Score saved successfully!"
        );


        return true;

    }

    catch (error) {

        console.error(
            "SAVE SCORE ERROR:",
            error
        );

        return false;

    }

}


// =========================================
// GET LEADERBOARD
// =========================================

async function getLeaderboard() {

    try {

        const { data, error } =
            await mathtypeSupabase
                .from("leaderboard")
                .select(
                    "name, score, created_at"
                )
                .order(
                    "score",
                    {
                        ascending: false
                    }
                )
                .limit(10);


        if (error) {

            console.error(
                "SUPABASE LOAD ERROR:",
                error
            );

            return [];

        }


        return data || [];

    }

    catch (error) {

        console.error(
            "GET LEADERBOARD ERROR:",
            error
        );

        return [];

    }

}


// =========================================
// DISPLAY LEADERBOARD
// =========================================

async function showLeaderboard() {

    const container =
        document.getElementById(
            "leaderboard"
        );


    if (!container) {

        console.error(
            "Leaderboard container not found."
        );

        return;

    }


    container.innerHTML =
        "<div>loading...</div>";


    const leaderboard =
        await getLeaderboard();


    container.innerHTML = "";


    // =====================================
    // HEADER
    // =====================================

    const header =
        document.createElement(
            "div"
        );


    header.className =
        "leaderboard-header";


    header.innerHTML = `
        <span>#</span>
        <span>name</span>
        <span>score</span>
    `;


    container.appendChild(
        header
    );


    // =====================================
    // EMPTY LEADERBOARD
    // =====================================

    if (
        leaderboard.length === 0
    ) {

        const empty =
            document.createElement(
                "div"
            );


        empty.className =
            "leaderboard-row";


        empty.innerHTML = `
            <span></span>
            <span>no scores yet</span>
            <span></span>
        `;


        container.appendChild(
            empty
        );


        return;

    }


    // =====================================
    // DISPLAY SCORES
    // =====================================

    leaderboard.forEach(
        function(entry, index) {

            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "leaderboard-row";


            row.innerHTML = `
                <span>${index + 1}</span>
                <span>${entry.name}</span>
                <span>${Number(entry.score).toFixed(1)}</span>
            `;


            container.appendChild(
                row
            );

        }
    );

}