// =========================================
// MATHTYPE - TIMER
// 30-second timer with centiseconds
// =========================================

let timeRemaining = 30;
let timerInterval = null;
let timerStartTime = null;


// =========================================
// RESET TIMER
// =========================================

function resetTimer() {

    stopTimer();

    timeRemaining = 30;

    timerStartTime = null;

    updateTimerDisplay();

}


// =========================================
// START TIMER
// =========================================

function startTimer() {

    // Prevent multiple timers
    if (timerInterval !== null) {
        return;
    }


    timerStartTime = performance.now();


    timerInterval = setInterval(() => {

        const elapsed =
            performance.now() -
            timerStartTime;


        const remaining =
            Math.max(
                0,
                30000 - elapsed
            );


        timeRemaining =
            remaining / 1000;


        updateTimerDisplay();


        // Time is over

        if (remaining <= 0) {

            timeRemaining = 0;

            stopTimer();

            endGame();

        }

    }, 10);

}


// =========================================
// STOP TIMER
// =========================================

function stopTimer() {

    if (timerInterval !== null) {

        clearInterval(timerInterval);

        timerInterval = null;

    }

}


// =========================================
// GET TIME REMAINING
// =========================================

function getTimeRemaining() {

    return timeRemaining;

}