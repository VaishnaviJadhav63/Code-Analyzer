// Elements ko target karna
const checkBtn = document.getElementById('checkBtn');
const side1Input = document.getElementById('side1');
const side2Input = document.getElementById('side2');
const side3Input = document.getElementById('side3');
const resultBox = document.getElementById('resultBox');

// Button click event
checkBtn.addEventListener('click', function() {
    const val1 = side1Input.value.trim();
    const val2 = side2Input.value.trim();
    const val3 = side3Input.value.trim();

    // Khali input check karna
    if (val1 === "" || val2 === "" || val3 === "") {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Please fill in all three sides!";
        return;
    }

    const a = Number(val1);
    const b = Number(val2);
    const c = Number(val3);

    // Negative ya zero values check karna
    if (a <= 0 || b <= 0 || c <= 0) {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Sides must be greater than zero!";
        return;
    }

    // Valid Triangle Check (Triangle inequality theorem)
    if ((a + b > c) && (a + c > b) && (b + c > a)) {
        let type = "";

        // Triangle Type Logic
        if (a === b && b === c) {
            type = "Equilateral Triangle (All sides are equal)";
        } else if (a === b || b === c || a === c) {
            type = "Isosceles Triangle (Two sides are equal)";
        } else {
            type = "Scalene Triangle (All sides are different)";
        }

        resultBox.style.color = "#38bdf8";
        resultBox.textContent = `Valid Triangle: ${type}`;
    } else {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Invalid Triangle! Sum of any two sides must be greater than the third side.";
    }
});