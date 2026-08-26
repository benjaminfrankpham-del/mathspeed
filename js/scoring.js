// scoring.js
// Responsible for score, accuracy, and answer statistics


let score = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;
let problemsCompleted = 0;


// Reset all scoring data
function resetScore() {

    score = 0;
    correctAnswers = 0;
    incorrectAnswers = 0;
    problemsCompleted = 0;

}


// Handle a correct answer
function recordCorrectAnswer() {

    score += 1;

    correctAnswers++;
    problemsCompleted++;

}


// Handle an incorrect answer
function recordIncorrectAnswer() {

    score -= 0.3;

    incorrectAnswers++;

}


// Get the current score
function getScore() {

    return Math.max(0, score);

}


// Get accuracy percentage
function getAccuracy() {

    const totalAttempts =
        correctAnswers + incorrectAnswers;

    if (totalAttempts === 0) {
        return 100;
    }

    return (
        correctAnswers / totalAttempts
    ) * 100;

}


// Get all statistics
function getStats() {

    return {

        score: getScore(),

        correct: correctAnswers,

        incorrect: incorrectAnswers,

        problems: problemsCompleted,

        accuracy: getAccuracy()

    };

}