const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.getAttribute("data-value");

        // Clear
        if (value === "C") {
            currentInput = "";
            display.value = "";
            return;
        }

        // Toggle +/-
        if (value === "+/-") {
            if (currentInput) {
                currentInput = (-parseFloat(currentInput)).toString();
                display.value = currentInput;
            }
            return;
        }

        // Square Root
        if (value === "√") {
            if (currentInput) {
                currentInput = Math.sqrt(parseFloat(currentInput)).toString();
                display.value = currentInput;
            }
            return;
        }

        // Square
        if (value === "^2") {
            if (currentInput) {
                currentInput = Math.pow(parseFloat(currentInput), 2).toString();
                display.value = currentInput;
            }
            return;
        }

        // Percentage
        if (value === "%") {
            if (currentInput) {
                currentInput = (parseFloat(currentInput) / 100).toString();
                display.value = currentInput;
            }
            return;
        }

        // Equals
        if (button.id === "equals") {
            try {
                // Replace '×' and '÷' symbols with JS operators
                let expression = currentInput.replace(/×/g, "*").replace(/÷/g, "/");
                currentInput = eval(expression);
                display.value = currentInput;
            } catch {
                display.value = "Error";
                currentInput = "";
            }
            return;
        }

        // Append input
        currentInput += value;
        display.value = currentInput;
    });
});
