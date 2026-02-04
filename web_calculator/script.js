function calculate(operation) {
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const resultDisplay = document.getElementById('result');

    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);

    // Basic Validation
    if (isNaN(num1) || isNaN(num2)) {
        resultDisplay.textContent = "Please enter valid numbers";
        resultDisplay.style.color = "#e74c3c"; // Red color for error
        return;
    }

    // Reset color
    resultDisplay.style.color = "#4a90e2";

    let result;

    switch (operation) {
        case 'add':
            result = num1 + num2;
            break;
        case 'subtract':
            result = num1 - num2;
            break;
        case 'multiply':
            result = num1 * num2;
            break;
        case 'divide':
            if (num2 === 0) {
                resultDisplay.textContent = "Cannot divide by zero";
                resultDisplay.style.color = "#e74c3c";
                return;
            }
            result = num1 / num2;
            break;
        default:
            return;
    }

    // Display result, limiting decimals if necessary
    resultDisplay.textContent = Number.isInteger(result) ? result : result.toFixed(4);
}
