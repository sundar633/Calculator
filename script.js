const display = document.getElementById('display');
const historyDisplay = document.getElementById('historyDisplay');
const buttonsContainer = document.getElementById('buttonsContainer');
const historyBtn = document.getElementById('history');
const modeToggle = document.getElementById('modeToggle');

let currentInput = '';
let previousInput = '';
let operator = null;
let history = [];
let isScientific = false;

const basicButtons = [
    { label: 'C', class: 'clear' },
    { label: '%', action: 'percent' },
    { label: '÷', action: 'divide' },
    { label: '×', action: 'multiply' },
    { label: '7', number: '7' },
    { label: '8', number: '8' },
    { label: '9', number: '9' },
    { label: '−', action: 'subtract' },
    { label: '4', number: '4' },
    { label: '5', number: '5' },
    { label: '6', number: '6' },
    { label: '+', action: 'add' },
    { label: '1', number: '1' },
    { label: '2', number: '2' },
    { label: '3', number: '3' },
    { label: '=', id: 'equals', class: 'equal' },
    { label: '0', number: '0', class: 'zero' },
    { label: '.', number: '.' }
];

const scientificButtons = [
    { label: 'C', class: 'clear' },
    { label: 'sin', action: 'sin' },
    { label: 'cos', action: 'cos' },
    { label: 'tan', action: 'tan' },
    { label: 'π', action: 'pi' },
    { label: '7', number: '7' },
    { label: '8', number: '8' },
    { label: '9', number: '9' },
    { label: '÷', action: 'divide' },
    { label: '4', number: '4' },
    { label: '5', number: '5' },
    { label: '6', number: '6' },
    { label: '×', action: 'multiply' },
    { label: '1', number: '1' },
    { label: '2', number: '2' },
    { label: '3', number: '3' },
    { label: '+', action: 'add' },
    { label: '0', number: '0', class: 'zero' },
    { label: '.', number: '.' },
    { label: '−', action: 'subtract' },
    { label: '=', id: 'equals', class: 'equal' }
];

function loadButtons() {
    buttonsContainer.innerHTML = '';
    const buttons = isScientific ? scientificButtons : basicButtons;
    buttons.forEach(btn => {
        const button = document.createElement('button');
        button.textContent = btn.label;
        button.className = 'btn';
        if (btn.class) button.classList.add(btn.class);
        if (btn.id) button.id = btn.id;

        if (btn.number !== undefined) {
            button.dataset.number = btn.number;
        }
        if (btn.action !== undefined) {
            button.dataset.action = btn.action;
        }

        button.addEventListener('click', () => {
            if (btn.number !== undefined) {
                handleNumber(btn.number);
            } else if (btn.action !== undefined) {
                handleAction(btn.action);
            } else if (btn.id === 'clear') {
                clearDisplay();
            } else if (btn.id === 'equals') {
                calculate();
            }
        });

        buttonsContainer.appendChild(button);
    });
}

modeToggle.addEventListener('click', () => {
    isScientific = !isScientific;
    modeToggle.textContent = isScientific ? 'Basic' : 'More';
    loadButtons();
});

historyBtn.addEventListener('click', () => {
    toggleHistory();
});

function handleNumber(num) {
    if (num === '.' && currentInput.includes('.')) return;
    currentInput += num;
    updateDisplay();
}

function handleAction(action) {
    if (action === 'sin' || action === 'cos' || action === 'tan' || action === 'pi') {
        applyScientificFunction(action);
        return;
    }
    if (currentInput === '') return;
    if (previousInput !== '') {
        calculate();
    }
    operator = action;
    previousInput = currentInput;
    currentInput = '';
    updateDisplay();
}

function applyScientificFunction(action) {
    let value = parseFloat(currentInput);
    if (isNaN(value)) return;

    let result = 0;
    switch(action) {
        case 'sin':
            result = Math.sin(value * Math.PI / 180);
            break;
        case 'cos':
            result = Math.cos(value * Math.PI / 180);
            break;
        case 'tan':
            result = Math.tan(value * Math.PI / 180);
            break;
        case 'pi':
            result = Math.PI;
            break;
    }
    const expression = `${action}(${currentInput}) = ${result}`;
    history.push(expression);
    currentInput = result.toString();
    updateDisplay();
}

function calculate() {
    let result = 0;
    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(curr)) return;

    switch(operator) {
        case 'add':
            result = prev + curr;
            break;
        case 'subtract':
            result = prev - curr;
            break;
        case 'multiply':
            result = prev * curr;
            break;
        case 'divide':
            result = curr !== 0 ? prev / curr : 'Error';
            break;
        case 'percent':
            result = prev * (curr / 100);
            break;
        default:
            return;
    }

    const expression = `${previousInput} ${formatOperator(operator)} ${currentInput} = ${result}`;
    history.push(expression);

    currentInput = result.toString();
    operator = null;
    previousInput = '';
    updateDisplay();
}

function clearDisplay() {
    currentInput = '';
    previousInput = '';
    operator = null;
    updateDisplay();
}

function updateDisplay() {
    let expression = '';
    if (previousInput && operator) {
        expression = `${previousInput} ${formatOperator(operator)} ${currentInput}`;
    } else {
        expression = currentInput;
    }
    display.value = expression || '0';
}

function formatOperator(op) {
    switch(op) {
        case 'add': return '+';
        case 'subtract': return '−';
        case 'multiply': return '×';
        case 'divide': return '÷';
        case 'percent': return '%';
        default: return '';
    }
}

function toggleHistory() {
    if (historyDisplay.style.display === 'none' || historyDisplay.style.display === '') {
        historyDisplay.style.display = 'block';
        historyDisplay.innerHTML = history.length > 0 ? history.join('<br>') : 'No history yet';
    } else {
        historyDisplay.style.display = 'none';
    }
}


loadButtons();
