let display = document.getElementById("display");
let memory = 0;

function appendValue(value) {
    if (display.innerText === "0") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

function clearDisplay() {
    display.innerText = "0";
}

function deleteLast() {
    display.innerText = display.innerText.slice(0, -1) || "0";
}

function calculate() {
    try {
        display.innerText = eval(display.innerText.replace(/×/g, "*").replace(/÷/g, "/"));
    } catch {
        display.innerText = "Error";
    }
}

/* Memory Functions */
function memoryAdd() {
    try {
        memory += parseFloat(display.innerText) || 0;
    } catch {}
}

function memorySubtract() {
    try {
        memory -= parseFloat(display.innerText) || 0;
    } catch {}
}

function memoryRecall() {
    display.innerText = memory.toString();
}

function memoryClear() {
    memory = 0;
}