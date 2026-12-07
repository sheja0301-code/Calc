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