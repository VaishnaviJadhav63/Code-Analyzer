// Elements ko target karna
const checkBtn = document.getElementById('checkBtn');
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operationSelect = document.getElementById('operation');
const resultBox = document.getElementById('resultBox');

// Button click event
checkBtn.addEventListener('click', function() {
    const val1 = num1Input.value.trim();
    const val2 = num2Input.value.trim();
    const operation = operationSelect.value;

    // Khali input check karna
    if (val1 === "" || val2 === "") {
        resultBox.style.color = "#f87171";
        resultBox.textContent = "Please fill in both numbers!";
        return;
    }

    const n1 = Number(val1);
    const n2 = Number(val2);
    let result;

    // Calculation logic based on selected operation
    switch (operation) {
        case 'add':
            result = n1 + n2;
            break;
        case 'subtract':
            result = n1 - n2;
            break;
        case 'multiply':
            result = n1 * n2;
            break;
        case 'divide':
            if (n2 === 0) {
                resultBox.style.color = "#f87171";
                resultBox.textContent = "Error: Division by zero is not allowed!";
                return;
            }
            result = n1 / n2;
            break;
        case 'modulo':
            result = n1%n2;
            break; 
        case 'power':
            result = Math.pow(n1,n2);
            break;
        default:
            result = 0;
    }

    resultBox.style.color = "#38bdf8";
    resultBox.textContent = `Result: ${result}`;
});