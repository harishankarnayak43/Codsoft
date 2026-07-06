const screen = document.getElementById('screen');
let currentInput = '';

function appendNumber(number) {
    if (currentInput === '0' && number === '0') return;
    
    if (currentInput === '0') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateScreen();
}

function appendOperator(operator) {
    if (currentInput === '') return;
    
    const lastChar = currentInput.slice(-1);
    if (['+', '-', '*', '/'].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + operator;
    } else {
        currentInput += operator;
    }
    updateScreen();
}

function appendDecimal(dot) {
    const parts = currentInput.split(/[\+\-\*\/]/);
    const currentNumber = parts[parts.length - 1];

    if (currentNumber.includes('.')) return;

    if (currentInput === '' || ['+', '-', '*', '/'].includes(currentInput.slice(-1))) {
        currentInput += '0.';
    } else {
        currentInput += dot;
    }
    updateScreen();
}

function clearScreen() {
    currentInput = '';
    updateScreen();
}

function updateScreen() {
    screen.value = currentInput
        .replace(/\*/g, ' × ')
        .replace(/\//g, ' ÷ ')
        .replace(/\+/g, ' + ')
        .replace(/\-/g, ' - ');
}

function calculate() {
    if (currentInput === '') return;

    try {
        const result = new Function(`return ${currentInput}`)();
        
        if (result === Infinity || isNaN(result)) {
            screen.value = "Error";
            currentInput = '';
        } else {
            currentInput = parseFloat(result.toFixed(8)).toString();
            updateScreen();
        }
    } catch (error) {
        screen.value = "Error";
        currentInput = '';
    }
}