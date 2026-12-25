// Check button aur inputs ko target karna
const checkBtn = document.getElementById('checkBtn');
const numberInput = document.getElementById('numberInput');
const resultBox = document.getElementById('resultBox');

// Button par click event lagana
checkBtn.addEventListener('click', function() {
    const value = numberInput.value.trim();

    // Check karna ki input khali toh nahi hai
    if (value === "") {
        resultBox.style.color = "#f87171"; // Red color for warning
        resultBox.textContent = "Please enter a valid number!";
        return;
    }

    const num = Number(value);

    // Even ya Odd check karna
    if (num % 2 === 0) {
        resultBox.style.color = "#38bdf8"; // Blue/Cyan color for success
        resultBox.textContent = `${num} is an Even number.`;
    } else {
        resultBox.style.color = "#38bdf8";
        resultBox.textContent = `${num} is an Odd number.`;
    }
});



   