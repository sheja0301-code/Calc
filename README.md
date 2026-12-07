# Ex.06 Design of a Standard Calculator
## Date:

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
calc.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Sheja Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="calculator">
    <h1>CALCULATOR</h1>
    <div id="display">0</div>
    <br>

    <button onclick="clearDisplay()">C</button>
    <button onclick="deleteLast()">DEL</button>
    <button onclick="appendOperator('%')">%</button>
    <button onclick="appendOperator('/')">/</button>
    <br>

    <button onclick="appendNumber('7')">7</button>
    <button onclick="appendNumber('8')">8</button>
    <button onclick="appendNumber('9')">9</button>
    <button onclick="appendOperator('*')">*</button>
    <br>

    <button onclick="appendNumber('4')">4</button>
    <button onclick="appendNumber('5')">5</button>
    <button onclick="appendNumber('6')">6</button>
    <button onclick="appendOperator('-')">-</button>
    <br>

    <button onclick="appendNumber('1')">1</button>
    <button onclick="appendNumber('2')">2</button>
    <button onclick="appendNumber('3')">3</button>
    <button onclick="appendOperator('+')">+</button>
    <br>

    <button onclick="squareNumber()">x²</button>
    <button onclick="appendNumber('0')">0</button>
    <button onclick="appendNumber('.')">.</button>
    <button onclick="squareRoot()">√</button>
    <br>

    <button class="equal" onclick="calculate()">=</button>
  </div>

  <script src="calc.js"></script>
</body>
</html>

style.css

body {
  background-color: #f3e8ff;
  text-align: center;
  font-family: 'Segoe UI', Arial, sans-serif;
}

.calculator {
  background-color: #4a1d6e;
  width: 300px;
  padding: 20px;
  border-radius: 20px;
  margin: 50px auto;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.calculator h1 {
  color: #ffd6f5;
  margin-top: 0;
}

#display {
  background-color: #ede0ff;
  color: #2b0f42;
  padding: 15px;
  margin-bottom: 15px;
  text-align: right;
  border-radius: 10px;
  font-size: 22px;
  min-height: 26px;
  overflow-x: auto;
}

button {
  width: 60px;
  height: 45px;
  margin: 5px;
  border: none;
  border-radius: 10px;
  background-color: #c77dff;
  font-size: 18px;
  cursor: pointer;
}

button:hover {
  background-color: #ff9ed8;
}

.equal {
  width: 150px;
  background-color: #ff6fb5;
}

calc.js
let display = document.getElementById("display");

function appendNumber(number) {
  if (display.innerHTML === "0" || display.innerHTML === "Error") {
    display.innerHTML = number;
  } else {
    display.innerHTML += number;
  }
}

function appendOperator(operator) {
  if (display.innerHTML === "Error") {
    display.innerHTML = "0";
  }
  display.innerHTML += operator;
}

function clearDisplay() {
  display.innerHTML = "0";
}

function deleteLast() {
  if (display.innerHTML === "Error") {
    display.innerHTML = "0";
    return;
  }
  display.innerHTML = display.innerHTML.slice(0, -1) || "0";
}

function calculate() {
  try {
    display.innerHTML = eval(display.innerHTML);
  } catch {
    display.innerHTML = "Error";
  }
}

function squareNumber() {
  try {
    display.innerHTML = Math.pow(eval(display.innerHTML), 2);
  } catch {
    display.innerHTML = "Error";
  }
}

function squareRoot() {
  try {
    let result = Math.sqrt(eval(display.innerHTML));
    display.innerHTML = isNaN(result) ? "Error" : result;
  } catch {
    display.innerHTML = "Error";
  }
}

## OUTPUT:

![alt text](<Screenshot 2026-12-07 144405.png>)


## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
