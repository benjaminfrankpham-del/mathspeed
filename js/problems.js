// problems.js
// Responsible for generating math problems

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function generateAddition() {
    const num1 = randomNumber(1, 12);
    const num2 = randomNumber(1, 12);

    return {
        text: `${num1} + ${num2}`,
        answer: num1 + num2
    };
}


function generateSubtraction() {
    let num1 = randomNumber(1, 12);
    let num2 = randomNumber(1, 12);

    // Prevent negative answers
    if (num2 > num1) {
        [num1, num2] = [num2, num1];
    }

    return {
        text: `${num1} - ${num2}`,
        answer: num1 - num2
    };
}


function generateMultiplication() {
    const num1 = randomNumber(2, 12);
    const num2 = randomNumber(2, 12);

    return {
        text: `${num1} × ${num2}`,
        answer: num1 * num2
    };
}


function generateDivision() {
    // Generate division problems with whole-number answers

    const divisor = randomNumber(2, 12);
    const answer = randomNumber(2, 12);

    const dividend = divisor * answer;

    return {
        text: `${dividend} ÷ ${divisor}`,
        answer: answer
    };
}


function generateProblem() {

    const problemTypes = [
        generateAddition,
        generateSubtraction,
        generateMultiplication,
        generateDivision
    ];

    const randomType =
        problemTypes[randomNumber(0, problemTypes.length - 1)];

    return randomType();
}