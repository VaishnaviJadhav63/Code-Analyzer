// Elements ko target karna
const checkBtn = document.getElementById('checkBtn');
const yearInput = document.getElementById('yearInput');
const resultBox = document.getElementById('resultBox');

// Button click event
checkBtn.addEventListener('click', function() {
    const value = yearInput.value.trim();

    // Khali input check karna
    if (value === "") {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Please enter a year!";
        return;
    }

    const year = Number(value);

    // Leap Year check karne ka logic
    // (Year 400 se divisible ho, YA 4 se divisible ho par 100 se nahi)
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        resultBox.style.color = "#38bdf8";
        resultBox.textContent = `${year} is a Leap Year.`;
    } else {
        resultBox.style.color = "#38bdf8";
        resultBox.textContent = `${year} is not a Leap Year.`;
    }
});