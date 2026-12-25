// Elements ko target karna
const checkBtn = document.getElementById('checkBtn');
const numberInput = document.getElementById('numberInput');
const resultBox = document.getElementById('resultBox');

// Button click event
checkBtn.addEventListener('click', function() {
    const value = numberInput.value.trim();

    // Khali input check karna
    if (value === "") {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Please enter a number!";
        return;
    }

    const num = Number(value);

    // Positive, Negative, ya Zero check karne ka logic
    if (num > 0) {
        resultBox.style.color = "#38bdf8";
        resultBox.textContent = `${num} is a Positive Number.`;
    } else if (num < 0) {
        resultBox.style.color = "#38bdf8";
        resultBox.textContent = `${num} is a Negative Number.`;
    } else {
        resultBox.style.color = "#38bdf8";
        resultBox.textContent = "The number is Zero (0).";
    }
});