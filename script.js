document.addEventListener("DOMContentLoaded", () => {
    const displayMain = document.getElementById("display-main");
    const displayBottom = document.getElementById("display-bottom");
    
    let currentInput = "0";
    let previousInput = "";
    let operator = null;
    let waitingForNewValue = false;

    const updateDisplay = () => {
        displayMain.textContent = currentInput;
        if (operator && previousInput) {
            displayBottom.textContent = `${previousInput} ${operator}`;
        } else {
            displayBottom.textContent = "0";
        }
    };

    const handleNumber = (num) => {
        if (waitingForNewValue) {
            currentInput = num;
            waitingForNewValue = false;
        } else {
            if (currentInput === "0" && num !== ".") {
                currentInput = num;
            } else {
                if (num === "." && currentInput.includes(".")) return;
                currentInput += num;
            }
        }
        updateDisplay();
    };

    const handleOperator = (op) => {
        if (operator && !waitingForNewValue) {
            calculate();
        }
        operator = op;
        previousInput = currentInput;
        waitingForNewValue = true;
        updateDisplay();
    };

    const calculate = () => {
        if (!operator || !previousInput) return;
        
        let result = 0;
        const prev = parseFloat(previousInput);
        const curr = parseFloat(currentInput);

        switch (operator) {
            case "+":
                result = prev + curr;
                break;
            case "-":
                result = prev - curr;
                break;
            case "*":
                result = prev * curr;
                break;
            case "/":
                result = curr !== 0 ? prev / curr : "Error";
                break;
        }

        if (result !== "Error") {
            // formatting to max 10 decimals to avoid JS floating point issues
            result = Math.round(result * 10000000000) / 10000000000;
            currentInput = result.toString();
        } else {
            currentInput = "Error";
        }
        
        operator = null;
        previousInput = "";
        waitingForNewValue = true;
        updateDisplay();
    };

    const clearAll = () => {
        currentInput = "0";
        previousInput = "";
        operator = null;
        waitingForNewValue = false;
        updateDisplay();
    };

    const handleBackspace = () => {
        if (waitingForNewValue) return;
        if (currentInput.length > 1) {
            currentInput = currentInput.slice(0, -1);
        } else {
            currentInput = "0";
        }
        updateDisplay();
    };

    const toggleSign = () => {
        if (currentInput !== "0" && currentInput !== "Error") {
            if (currentInput.startsWith("-")) {
                currentInput = currentInput.substring(1);
            } else {
                currentInput = "-" + currentInput;
            }
            updateDisplay();
        }
    };

    document.querySelectorAll(".btn").forEach(button => {
        button.addEventListener("click", () => {
            if (button.classList.contains("num")) {
                handleNumber(button.dataset.value);
            } else if (button.dataset.action === "operator") {
                // map symbols to proper operators
                let op = button.dataset.value;
                handleOperator(op);
            } else if (button.dataset.action === "calculate") {
                calculate();
            } else if (button.dataset.action === "clear") {
                clearAll();
            } else if (button.dataset.action === "backspace") {
                handleBackspace();
            } else if (button.dataset.action === "toggle-sign") {
                toggleSign();
            }
        });
    });

    // Initial display update
    updateDisplay();
});