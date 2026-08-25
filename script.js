let display = document.getElementById("display");
let numberButtons = document.querySelectorAll(".number");
let historyList = document.querySelector(".history-list");

function addToHistory(expression, result) {
    let historyItem = document.createElement("div");
    historyItem.textContent = expression + " = " + result;
    historyList.appendChild(historyItem);
}

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (justCalculated) {
            display.textContent = button.textContent;
            justCalculated = false;
        } else {
            display.textContent += button.textContent;
        }
});
});

let operatorButtons = document.querySelectorAll(".operator");

let firstNumber = "";
let operator = "";
let justCalculated = false;

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (
            display.textContent.endsWith("+") ||
            display.textContent.endsWith("−") ||
            display.textContent.endsWith("×") ||
            display.textContent.endsWith("÷")
        ) {
            display.textContent = display.textContent.slice(0, -1);
        }
        firstNumber = display.textContent;
        operator = button.textContent;
        display.textContent += button.textContent;
        justCalculated = false;
});
});

let equalsButton = document.querySelector(".equals");

equalsButton.addEventListener("click", () => {
    if (
        operator === "" ||
        display.textContent.endsWith("+") ||
        display.textContent.endsWith("−") ||
        display.textContent.endsWith("×") ||
        display.textContent.endsWith("÷")
    ) {
        return;
    }
    let expression = display.textContent;
    let secondNumber = display.textContent.split(operator)[1];
    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);
    if (operator === "+") {
        display.textContent = num1 + num2;
        justCalculated = true;
        addToHistory(expression, display.textContent);
    } else if (operator === "−") {
        display.textContent = num1 - num2;
        justCalculated = true;
        addToHistory(expression, display.textContent);
    } else if (operator === "×") {
        display.textContent = num1 * num2;
        justCalculated = true;
        addToHistory(expression, display.textContent);
    } else if (operator === "÷") {
        if (num2 === 0) {
    display.textContent = "Error";} 
    else {
    display.textContent = num1 / num2;
    justCalculated = true;
    addToHistory(expression, display.textContent);
     }
    }
});

let clearButton = document.querySelector(".clear");

clearButton.addEventListener("click", () => {
    display.textContent = "";
    firstNumber = "";
    operator = "";
    justCalculated = false;
});

let decimalButton = document.querySelector(".decimal");

decimalButton.addEventListener("click", () => {

    if (justCalculated) {
        display.textContent = "0.";
        justCalculated = false;
        return;
    }

    if (operator === "") {

        if (display.textContent === "") {
            display.textContent = "0.";
        } else if (!display.textContent.includes(".")) {
            display.textContent += ".";
        }

    } else {

        let parts = display.textContent.split(operator);
        let currentNumber = parts[1];

        if (!currentNumber.includes(".")) {
            display.textContent += ".";
        }
    }
});

let backspaceButton = document.querySelector(".backspace");

backspaceButton.addEventListener("click", () => {
    display.textContent = display.textContent.slice(0, -1);
    justCalculated = false;
});

let percentageButton = document.querySelector(".percentage");

percentageButton.addEventListener("click", () => {
    display.textContent = Number(display.textContent) / 100;
});

let calculatorScreen = document.querySelector(".calculator-screen");
let historyScreen = document.querySelector(".history-screen");
let historyButton = document.querySelector(".history-button");
let closeHistoryButton = document.querySelector(".close-history");

historyButton.addEventListener("click", () => {
    calculatorScreen.style.display = "none";
    historyScreen.style.display = "block";
});

closeHistoryButton.addEventListener("click", () => {
    historyScreen.style.display = "none";
    calculatorScreen.style.display = "block";
});

document.addEventListener("keydown", (event) => {
    if (event.key >= "0" && event.key <= "9") {
        numberButtons.forEach(button => {
            if (button.textContent === event.key) {
                button.click();
            }
        });
    }
    if (
    event.key === "+" ||
    event.key === "-" ||
    event.key === "*" ||
    event.key === "/"
    ) {
    let keyboardOperator = event.key;
    if (keyboardOperator === "-") {
        keyboardOperator = "−";
    } else if (keyboardOperator === "*") {
        keyboardOperator = "×";
    } else if (keyboardOperator === "/") {
        keyboardOperator = "÷";
    }
    operatorButtons.forEach(button => {
        if (button.textContent === keyboardOperator) {
            button.click();
        }
    });
    }
    if (event.key === "Enter") {
    equalsButton.click();
    }
    if (event.key === "Backspace") {
    backspaceButton.click();
    }
    if (event.key === "Escape") {
    clearButton.click();
    }
    if (event.key === ".") {
    decimalButton.click();
    }
    if (event.key === "%") {
    percentageButton.click();
    }
});

let themeButton = document.querySelector(".theme-button");

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeButton.textContent = "Dark Mode";
        localStorage.setItem("theme", "light");
    }
});

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark-mode");
    themeButton.textContent = "Light Mode";
 }