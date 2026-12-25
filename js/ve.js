// Elements ko target karna
const checkBtn = document.getElementById('checkBtn');
const ageInput = document.getElementById('ageInput');
const resultBox = document.getElementById('resultBox');

// Button click event
checkBtn.addEventListener('click', function() {
    const value = ageInput.value.trim();

    // Khali input check karna
    if (value === "") {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Please enter your age!";
        return;
    }

    const age = Number(value);

    // Negative ya invalid age check karna
    if (age < 0 || age > 120) {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Please enter a valid human age!";
        return;
    }

    // Voting Eligibility Logic (Age >= 18)
    if (age >= 18) {
        resultBox.style.color = "#22c55e";
        resultBox.textContent = "Eligible to vote";
    } else {
        resultBox.style.color = "#ef4444";
        resultBox.textContent = "Not eligible";
    }
});