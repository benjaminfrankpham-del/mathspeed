// =========================================
// MATHTYPE - GAME.JS
// =========================================


// =========================================
// GAME STATE
// =========================================

const GAME_STATES = {
    START: "start",
    PLAYING: "playing",
    RESULTS: "results"
};


let currentState = GAME_STATES.START;

let currentProblem = null;


// =========================================
// ELEMENTS
// =========================================

const restartButton =
    document.getElementById("restart");

const gameRestartButton =
    document.getElementById("game-restart");

const leaderboardLink =
    document.getElementById("leaderboard-link");

const testLink =
    document.getElementById("test-link");

const startScreen =
    document.getElementById("start-screen");

const gameScreen =
    document.getElementById("game-screen");

const resultsScreen =
    document.getElementById("results-screen");

const leaderboardScreen =
    document.getElementById("leaderboard-screen");

const startMessage =
    document.getElementById("start-message");

const restartHint =
    document.getElementById("restart-hint");


// =========================================
// START GAME
// =========================================

function startGame() {

    if (
        currentState !==
        GAME_STATES.START
    ) {
        return;
    }


    // Reset game data

    resetScore();

    resetTimer();


    // Change state

    currentState =
        GAME_STATES.PLAYING;


    // Hide start screen

    if (startScreen) {

        startScreen.style.display =
            "none";

    }


    // Show game screen

    if (gameScreen) {

        gameScreen.style.display =
            "block";

    }


    // Enable answer input

    answerInput.disabled =
        false;


    // Hide ready message

    if (startMessage) {

        startMessage.style.display =
            "none";

    }


    // Hide restart hint

    if (restartHint) {

        restartHint.style.display =
            "none";

    }


    // Make sure the same
    // preview problem is displayed

    displayProblem(
        currentProblem
    );


    // Start timer

    startTimer();


    // Focus answer input

    focusAnswerInput();


    // Update statistics

    updateStatsDisplay();

}


// =========================================
// GENERATE NEXT PROBLEM
// =========================================

function generateNextProblem() {

    currentProblem =
        generateProblem();


    // Display on game screen

    displayProblem(
        currentProblem
    );


    // Display on start preview

    const previewProblem =
        document.getElementById(
            "preview-problem"
        );


    if (previewProblem) {

        previewProblem.textContent =
            currentProblem.text;

    }


    // Clear answer

    clearAnswerInput();

}


// =========================================
// SUBMIT ANSWER
// =========================================

function submitAnswer(
    playerAnswer
) {

    if (
        currentState !==
        GAME_STATES.PLAYING
    ) {

        return;

    }


    const numericAnswer =
        Number(playerAnswer);


    // =====================================
    // CORRECT
    // =====================================

    if (
        numericAnswer ===
        currentProblem.answer
    ) {

        recordCorrectAnswer();

        showCorrectFeedback();


        // Generate next problem

        generateNextProblem();

    }


    // =====================================
    // INCORRECT
    // =====================================

    else {

        recordIncorrectAnswer();

        showIncorrectFeedback();

    }


    updateStatsDisplay();

}


// =========================================
// END GAME
// =========================================

function endGame() {

    if (
        currentState !==
        GAME_STATES.PLAYING
    ) {

        return;

    }


    // Stop timer

    stopTimer();


    // Change state

    currentState =
        GAME_STATES.RESULTS;


    // Disable input

    answerInput.disabled =
        true;


    // Update stats

    updateStatsDisplay();


    // Show results

    showResults();

}


// =========================================
// RESTART GAME
// =========================================

function restartGame() {

    location.reload();

}


// =========================================
// SHOW TEST SCREEN
// =========================================

function showTestScreen() {

    // Stop timer

    stopTimer();


    // Reset state

    currentState =
        GAME_STATES.START;


    // Hide everything else

    if (gameScreen) {

        gameScreen.style.display =
            "none";

    }


    if (resultsScreen) {

        resultsScreen.style.display =
            "none";

    }


    if (leaderboardScreen) {

        leaderboardScreen.style.display =
            "none";

    }


    // Show start screen

    if (startScreen) {

        startScreen.style.display =
            "block";

    }


    // Disable answer input

    answerInput.disabled =
        true;


    // Show ready message

    if (startMessage) {

        startMessage.style.display =
            "block";

    }


    // Show restart hint

    if (restartHint) {

        restartHint.style.display =
            "block";

    }


    // Make sure a problem exists

    if (!currentProblem) {

        generateNextProblem();

    }


    // Display the same problem

    const previewProblem =
        document.getElementById(
            "preview-problem"
        );


    if (
        previewProblem &&
        currentProblem
    ) {

        previewProblem.textContent =
            currentProblem.text;

    }


    // Update navigation

    setActiveNavigation(
        testLink
    );

}


// =========================================
// SHOW LEADERBOARD
// =========================================

function showLeaderboardScreen() {

    // Stop timer

    stopTimer();


    // If game was playing,
    // return to start state

    if (
        currentState ===
        GAME_STATES.PLAYING
    ) {

        currentState =
            GAME_STATES.START;

    }


    // Hide all screens

    if (startScreen) {

        startScreen.style.display =
            "none";

    }


    if (gameScreen) {

        gameScreen.style.display =
            "none";

    }


    if (resultsScreen) {

        resultsScreen.style.display =
            "none";

    }


    // Show leaderboard

    if (leaderboardScreen) {

        leaderboardScreen.style.display =
            "flex";

    }


    // Display leaderboard

    if (
        typeof showLeaderboard ===
        "function"
    ) {

        showLeaderboard();

    }


    // Update navigation

    setActiveNavigation(
        leaderboardLink
    );

}


// =========================================
// NAVIGATION ACTIVE STATE
// =========================================

function setActiveNavigation(
    activeLink
) {

    const links =
        document.querySelectorAll(
            ".navbar nav a"
        );


    links.forEach(
        function(link) {

            link.classList.remove(
                "active"
            );

        }
    );


    if (activeLink) {

        activeLink.classList.add(
            "active"
        );

    }

}


// =========================================
// KEYBOARD CONTROLS
// =========================================

document.addEventListener(
    "keydown",
    function(event) {


        // =================================
        // RESTART BUTTON
        // =================================

        if (
            event.key === "Enter" &&
            (
                document.activeElement ===
                    restartButton ||
                document.activeElement ===
                    gameRestartButton
            )
        ) {

            event.preventDefault();

            event.stopPropagation();

            restartGame();

            return;

        }


        // =================================
        // START GAME
        // =================================

        if (
            event.key === "Enter" &&
            currentState ===
                GAME_STATES.START
        ) {

            event.preventDefault();

            startGame();

            return;

        }


        // =================================
        // SUBMIT ANSWER
        // =================================

        if (
            event.key === "Enter" &&
            currentState ===
                GAME_STATES.PLAYING
        ) {

            event.preventDefault();

            submitAnswer(
                answerInput.value
            );

            return;

        }

    }
);


// =========================================
// RESTART BUTTON
// =========================================

if (restartButton) {

    restartButton.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            restartGame();

        }
    );

}


if (gameRestartButton) {

    gameRestartButton.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            restartGame();

        }
    );

}


// =========================================
// LEADERBOARD NAVIGATION
// =========================================

if (leaderboardLink) {

    leaderboardLink.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            showLeaderboardScreen();

        }
    );

}


// =========================================
// TEST NAVIGATION
// =========================================

if (testLink) {

    testLink.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            showTestScreen();

        }
    );

}


// =========================================
// INITIALIZE FIRST PROBLEM
// =========================================

// Generate ONE problem when
// the page first loads.

generateNextProblem();


// Update initial display

updateStatsDisplay();

updateTimerDisplay();

// =========================================
// PLAY AGAIN FROM LEADERBOARD
// =========================================

document
    .getElementById("play-again")
    .addEventListener(
        "click",
        function() {

            // Hide leaderboard
            document.getElementById(
                "leaderboard-screen"
            ).style.display = "none";


            // Show start screen
            document.getElementById(
                "start-screen"
            ).style.display = "block";


            // Reset game state
            currentState =
                GAME_STATES.START;


            // Reset score
            resetScore();


            // Reset timer
            resetTimer();


            // Reset the visible statistics
            updateStatsDisplay();


            // Generate a fresh preview problem
            if (
                typeof generateProblem === "function"
            ) {

                const preview =
                    generateProblem();


                const previewElement =
                    document.getElementById(
                        "preview-problem"
                    );


                if (previewElement) {

                    previewElement.textContent =
                        preview.text;

                }

            }


            // Reset the answer input
            answerInput.value = "";

            answerInput.disabled = true;

        }
    );