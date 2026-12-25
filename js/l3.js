// Elements ko target karna
const checkBtn = document.getElementById('checkBtn');
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const num3Input = document.getElementById('num3');
const resultBox = document.getElementById('resultBox');

// Button click event
checkBtn.addEventListener('click', function() {
    const val1 = num1Input.value.trim();
    const val2 = num2Input.value.trim();
    const val3 = num3Input.value.trim();

    // Check karna ki koi box khali toh nahi hai
    if (val1 === "" || val2 === "" || val3 === "") {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Please fill in all three numbers!";
        return;
    }

    const n1 = Number(val1);
    const n2 = Number(val2);
    const n3 = Number(val3);

    let greatest;

    // Sabse bada number nikalne ka logic
    if (n1 >= n2 && n1 >= n3) {
        greatest = n1;
    } else if (n2 >= n1 && n2 >= n3) {
        greatest = n2;
    } else {
        greatest = n3;
    }

    resultBox.style.color = "#38bdf8";
    resultBox.textContent = `The greatest number is: ${greatest}`;
});