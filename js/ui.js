// ui.js
// Responsible for updating everything the player sees


// =========================================
// HTML ELEMENTS
// =========================================

const timerElement =
    document.getElementById("timer");

const scoreElement =
    document.getElementById("score");

const problemCountElement =
    document.getElementById("problem-count");

const accuracyElement =
    document.getElementById("accuracy");

const correctElement =
    document.getElementById("correct");

const incorrectElement =
    document.getElementById("incorrect");

const problemElement =
    document.getElementById("problem");

const answerInput =
    document.getElementById("answer");

const messageElement =
    document.getElementById("message");


// =========================================
// TIMER
// =========================================

function updateTimerDisplay() {

    const time =
        getTimeRemaining();


    const seconds =
        Math.floor(time);


    const centiseconds =
        Math.floor(
            (time - seconds) * 100
        );


    timerElement.textContent =
        `${String(seconds).padStart(2, "0")}:${String(centiseconds).padStart(2, "0")}`;

}


// =========================================
// STATISTICS
// =========================================

function updateStatsDisplay() {

    const stats = getStats();


    scoreElement.textContent =
        stats.score.toFixed(1);


    problemCountElement.textContent =
        stats.problems;


    correctElement.textContent =
        stats.correct;


    incorrectElement.textContent =
        stats.incorrect;


    accuracyElement.textContent =
        `${stats.accuracy.toFixed(0)}%`;

}


// =========================================
// PROBLEM
// =========================================

function displayProblem(problem) {

    problemElement.textContent =
        problem.text;


    const previewProblem =
        document.getElementById(
            "preview-problem"
        );

    if (previewProblem) {

        previewProblem.textContent =
            problem.text;

    }

}


// =========================================
// INPUT
// =========================================

function clearAnswerInput() {

    answerInput.value = "";

}


function focusAnswerInput() {

    answerInput.focus();

}


// =========================================
// FEEDBACK
// =========================================

function showCorrectFeedback() {

    problemElement.classList.remove(
        "correct-animation"
    );


    // Force animation restart
    void problemElement.offsetWidth;


    problemElement.classList.add(
        "correct-animation"
    );

}


function showIncorrectFeedback() {

    answerInput.classList.remove(
        "incorrect-animation"
    );


    // Force animation restart
    void answerInput.offsetWidth;


    answerInput.classList.add(
        "incorrect-animation"
    );

}


// =========================================
// MESSAGE
// =========================================

function showMessage(text) {

    messageElement.textContent =
        text;

}


function clearMessage() {

    messageElement.textContent =
        "";

}

// Prevent mouse wheel from changing the answer

answerInput.addEventListener(
    "wheel",
    function(event) {

        event.preventDefault();

    }
);