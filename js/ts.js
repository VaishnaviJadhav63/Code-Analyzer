// Elements ko target karna
const redLight = document.getElementById('redLight');
const yellowLight = document.getElementById('yellowLight');
const greenLight = document.getElementById('greenLight');

const redBtn = document.getElementById('redBtn');
const yellowBtn = document.getElementById('yellowBtn');
const greenBtn = document.getElementById('greenBtn');
const resultBox = document.getElementById('resultBox');

// Sabhi lights ko off karne ka helper function
function turnOffAll() {
    redLight.classList.remove('active');
    yellowLight.classList.remove('active');
    greenLight.classList.remove('active');
}

// Red Button Click Event
redBtn.addEventListener('click', function() {
    turnOffAll();
    redLight.classList.add('active');
    resultBox.style.color = "#ef4444";
    resultBox.textContent = "Signal: STOP! Vehicles must halt.";
});

// Yellow Button Click Event
yellowBtn.addEventListener('click', function() {
    turnOffAll();
    yellowLight.classList.add('active');
    resultBox.style.color = "#eab308";
    resultBox.textContent = "Signal: READY! Get set to move or stop.";
});

// Green Button Click Event
greenBtn.addEventListener('click', function() {
    turnOffAll();
    greenLight.classList.add('active');
    resultBox.style.color = "#22c55e";
    resultBox.textContent = "Signal: GO! You can proceed safely.";
});