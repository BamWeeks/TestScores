"use strict";

function calculateAverage(scores) {
    let total = 0;

    for (const score of scores) {
        total += score;
    }

    return (total / scores.length).toFixed(1);
}

function displayScores(scores) {
    const low = Math.min(...scores);
    const high = Math.max(...scores);
    const average = calculateAverage(scores);

    alert(
        "Test Scores: " + scores.join(", ") +
        "\nLow Score: " + low +
        "\nHigh Score: " + high +
        "\nAverage Score: " + average
    );
}

const input = prompt("Enter test scores separated by commas:");

if (input === null || input.trim() === "") {
    alert("No scores were entered.");
} else {
    const scores = input.split(",").map(Number);
    displayScores(scores);
}