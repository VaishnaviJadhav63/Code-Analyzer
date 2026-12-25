/*grade code*/
// Elements ko target karna
const checkBtn = document.getElementById('checkBtn');
const marksInput = document.getElementById('marksInput');
const resultBox = document.getElementById('resultBox');

// Button click event
checkBtn.addEventListener('click', function() {
    const value = marksInput.value.trim();

    // Khali input check karna
    if (value === "") {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Please enter your marks!";
        return;
    }

    const marks = Number(value);

    // Valid range check (0 se 100)
    if (marks < 0 || marks > 100) {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Please enter valid marks between 0 and 100.";
        return;
    }
     let grade = "";

    // Grade calculation logic
    if (marks >= 90) {
        grade = "A+ (Outstanding)";
    } else if (marks >= 80) {
        grade = "A (Excellent)";
    } else if (marks >= 70) {
        grade = "B (Good)";
    } else if (marks >= 60) {
        grade = "C (Average)";
    } else if (marks >= 50) {
        grade = "D (Pass)";
    } else {
        grade = "F (Fail)";
    }

    resultBox.style.color = "#38bdf8";
    resultBox.textContent = `Your Grade is: ${grade}`;
});
