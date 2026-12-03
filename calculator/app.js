// Calculator v0 logic: digits, decimal, + − × ÷, equals, clear.

const display = document.getElementById("display");
const opKeys = document.querySelectorAll(".key-op");

let current = "0";      // the number being typed
let stored = null;      // the number before the operator
let operator = null;    // "+", "-", "*" or "/"
let startNew = false;   // next digit starts a fresh number

function render() {
  display.textContent = current;

  // Highlight the chosen operator until the next number is typed.
  opKeys.forEach((key) => {
    const isActive = operator !== null && startNew && key.dataset.op === operator;
    key.classList.toggle("is-active", isActive);
    key.setAttribute("aria-pressed", String(isActive));
  });
}

function calculate(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") return b === 0 ? NaN : a / b;
  return b;
}

function format(n) {
  if (!isFinite(n)) return "Error";
  // Whole numbers stay exact; only round results with decimals (fixes 0.1 + 0.2).
  if (Number.isInteger(n) && Math.abs(n) < 1e15) return String(n);
  return String(parseFloat(n.toPrecision(12)));
}

function inputDigit(d) {
  if (current === "Error" || startNew) {
    current = d;
    startNew = false;
  } else {
    current = current === "0" ? d : current + d;
  }
}

function inputDecimal() {
  if (current === "Error" || startNew) {
    current = "0.";
    startNew = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
}

function chooseOperator(op) {
  if (current === "Error") return;
  if (operator && !startNew) {
    current = format(calculate(stored, parseFloat(current), operator));
  }
  stored = parseFloat(current);
  operator = op;
  startNew = true;
}

function equals() {
  if (!operator || current === "Error") return;
  current = format(calculate(stored, parseFloat(current), operator));
  stored = null;
  operator = null;
  startNew = true;
}

function clearAll() {
  current = "0";
  stored = null;
  operator = null;
  startNew = false;
}

document.querySelector(".keys").addEventListener("click", (e) => {
  const key = e.target.closest("button");
  if (!key) return;

  if (key.dataset.digit) inputDigit(key.dataset.digit);
  else if (key.dataset.op) chooseOperator(key.dataset.op);
  else if (key.dataset.action === "decimal") inputDecimal();
  else if (key.dataset.action === "equals") equals();
  else if (key.dataset.action === "clear") clearAll();

  render();
});

render();
