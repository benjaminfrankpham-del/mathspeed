// =========================================
// MATHTYPE - RESULTS.JS
// Responsible for displaying final results
// and submitting scores to the leaderboard
// =========================================


// =========================================
// SHOW RESULTS
// =========================================

function showResults() {

    const stats =
        getStats();


    // =====================================
    // HIDE GAME SCREEN
    // =====================================

    document.getElementById(
        "game-screen"
    ).style.display = "none";


    // =====================================
    // SHOW RESULTS SCREEN
    // =====================================

    document.getElementById(
        "results-screen"
    ).style.display = "flex";


    // =====================================
    // UPDATE FINAL SCORE
    // =====================================

    document.getElementById(
        "final-score"
    ).textContent =
        stats.score.toFixed(1);


    // =====================================
    // UPDATE FINAL STATISTICS
    // =====================================

    document.getElementById(
        "final-problems"
    ).textContent =
        stats.problems;


    document.getElementById(
        "final-accuracy"
    ).textContent =
        `${stats.accuracy.toFixed(0)}%`;


    document.getElementById(
        "final-correct"
    ).textContent =
        stats.correct;


    document.getElementById(
        "final-incorrect"
    ).textContent =
        stats.incorrect;


    // =====================================
    // NAME INPUT
    // =====================================

    const nameInput =
        document.getElementById(
            "player-name"
        );


    nameInput.value = "";


    nameInput.focus();


    // =====================================
    // NAME INPUT VALIDATION
    // =====================================

    nameInput.oninput =
        function() {

            this.value =
                this.value
                    .replace(
                        /[^a-zA-Z]/g,
                        ""
                    )
                    .toUpperCase()
                    .slice(0, 3);

        };


    // =====================================
    // ENTER TO SUBMIT
    // =====================================

    nameInput.onkeydown =
        function(event) {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                submitScore();

            }

        };


    // =====================================
    // SUBMIT BUTTON
    // =====================================

    const submitButton =
        document.getElementById(
            "submit-score"
        );


    submitButton.onclick =
        submitScore;

}


async function submitScore() {

    const nameInput =
        document.getElementById(
            "player-name"
        );

    const submitButton =
        document.getElementById(
            "submit-score"
        );

    const name =
        nameInput.value
            .trim()
            .toUpperCase();


    // Require exactly 3 letters

    if (name.length !== 3) {

        nameInput.focus();

        return;

    }


    // Disable button while saving

    submitButton.disabled = true;

    submitButton.textContent =
        "saving...";


    // Save score

    const saved =
        await saveScore(
            name,
            getScore()
        );


    // If saving failed

    if (!saved) {

        submitButton.disabled = false;

        submitButton.textContent =
            "submit score";

        alert(
            "Unable to save your score. Please try again."
        );

        return;

    }


    // Score successfully saved

    submitButton.textContent =
        "saved!";


    // Wait briefly so "saved!" can be seen

    await new Promise(
        function(resolve) {

            setTimeout(
                resolve,
                500
            );

        }
    );


    // Hide results screen

    document.getElementById(
        "results-screen"
    ).style.display = "none";


    // Show leaderboard screen

    document.getElementById(
        "leaderboard-screen"
    ).style.display = "flex";


    // Load the updated leaderboard

    await showLeaderboard();

}