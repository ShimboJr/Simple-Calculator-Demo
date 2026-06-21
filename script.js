const iDisplay = document.getElementById('inputDisplay');
const oDisplay = document.getElementById('outputDisplay');
let parenCount = 1;

const clearDisplay = () => {
    iDisplay.value = "";
    oDisplay.value = "";
}

const appendNumber = (input) => {
    if (iDisplay.value.length < 25) {
        iDisplay.value += input;
    } else {
        alert("Can't enter more than 25 digits.")
    }
}

const appendOperator = (input) => {
    if (iDisplay.value.length < 25) {
        if (iDisplay.value.slice(-1) === '+' || iDisplay.value.slice(-1) === '-' || iDisplay.value.slice(-1) === '*' || iDisplay.value.slice(-1) === '/' || iDisplay.value.slice(-1) === '%') {
            iDisplay.value = iDisplay.value.slice(0,-1);
            iDisplay.value += input;
        } else {
            iDisplay.value += input;
        }
    } else {
        alert("Can't enter more than 25 digits.")
    }
}

const addParen = () => {
    if (parenCount === 1) {
        iDisplay.value += '(';
        parenCount--;
    } else if (parenCount === 0) {
        iDisplay.value += ')';
        parenCount++;
    } else {

    }
}

const backspaceDisplay = () => {
    if (iDisplay.value === "") {
        iDisplay.value = "";
    } else if (oDisplay.value === "Error") {
        oDisplay.value = "";
    }else {
        if (iDisplay.value.slice(-1) === '(') {
            iDisplay.value = iDisplay.value.slice(0,-1);
            oDisplay.value = "";
            parenCount++;
        } else if (iDisplay.value.slice(-1) === ')') {
            iDisplay.value = iDisplay.value.slice(0,-1);
            oDisplay.value = "";
            parenCount--;
        } else {
            iDisplay.value = iDisplay.value.slice(0,-1);
            oDisplay.value = "";
        }
    }
}

const toggleSign = () => {
    if (iDisplay.value.startsWith('-')) {
        iDisplay.value = iDisplay.value.substring(1);
    } else {
        iDisplay.value = '-' + iDisplay.value;
    }
}

const calc = () => {
    try {

        let expression = iDisplay.value;

        let match = expression.match(/^(\d+)([+\-])(\d+)%$/);

        if (match) {

            let firstNumber = Number(match[1]);
            let operator = match[2];
            let percentNumber = Number(match[3]);

            let percentValue = (percentNumber / 100) * firstNumber;

            if (operator === '+') {
                oDisplay.value = firstNumber + percentValue;
            }

            else if (operator === '-') {
                oDisplay.value = firstNumber - percentValue;
            }

        }
        else {
            // Normal calculations
            expression = expression.replace(/%/g, '/100');

            oDisplay.value = eval(expression);
        }
    }
    catch (error) {
        oDisplay.value = 'Error';
    }
}