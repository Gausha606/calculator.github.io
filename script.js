// Initialize current, previous and operator and select elements in DOM.
let currentValue = "0";
let previousValue = "";
let operator = null;
let display = document.querySelector(".display");
let buttons = document.querySelector(".buttons");
let equalsBtn = document.getElementById("equal");
let clearBtn = document.getElementById("reset");
let decimalBtn = document.getElementById("decimal");
let prevDisplay = document.getElementById("previous-display");

// Input and Result display logic
function UpdateDisplay() {
  display.innerText = currentValue; // Initially currentValue is 0 displaying in display box.
  if (previousValue !== "") {
    // When previousValue is not empty then display previousValue and operator in previous-display box.
    prevDisplay.innerText = previousValue + operator;
  } else {
    // else by default it shows 0 in previous-display box.
    prevDisplay.innerText = "0";
  }
}

// Handle numbers on each click logic
function handleNumber(num) {
  if ( currentValue === "0" || isNaN(currentValue) && currentValue !== ".") {
    // In the starting when currentValue is 0 then add number in place of currentValue and if there is any text inside currentValue then change this styles as well.
    display.style.fontSize = "48px";
    display.style.paddingBlock = "0";
    currentValue = num;
  } else {
    // When currentValue is not 0 then append digit to support multi-digit numbers.
    currentValue += num;
  }
  UpdateDisplay(); // calling display show function
}

//  Handle operator on each click logic
function handleOperator(opr) {
  if (currentValue === "0" && previousValue === "") return; // In the starting when currentValue is 0 and previousValue is empty you can not put operator in operator variable.

  if (currentValue === "0" && operator !== null) {
    //If user want to change operator after inputing first then use this logic
    operator = opr;
    UpdateDisplay();
    return;
  }

  if (previousValue !== "") {
    calculate();
  }
  previousValue = currentValue; // Assign currentValue to previousValue
  operator = opr; // Assign that operator into operator variable
  currentValue = "0"; // then Assign currentValue to 0
  UpdateDisplay(); // Then calling display show function
}

// Handle decimal by clicking on it
function handleDecimal() {
  if (!currentValue.includes(".")) {
    // First we check if decimal is include in currentValue otherwise we will include decimal
    currentValue += ".";
    UpdateDisplay();
  }
}

// Handle Clearing display
function ClearDisplay() {
  //When we click on Reset button it changes variables to initial value
  currentValue = "0";
  previousValue = "";
  operator = null;
  UpdateDisplay();
}

// All calculation logics
function calculate() {
  //first convert currentValue and previousValue into floating Number then use switch case to calculate
  let previous = parseFloat(previousValue);
  let current = parseFloat(currentValue);

  let result;

  switch (operator) {
    case "+":
      result = previous + current;
      break;
    case "-":
      result = previous - current;
      break;
    case "*":
      result = previous * current;
      break;
    case "/":
      if (current === 0) {
        result = "Cannot divide by 0";
        display.style.fontSize = "28px";
        display.style.paddingBlock = "12px";
      } else {
        result = previous / current;
      }
      break;
    case "%":
      if (current === 0) {
        result = "Divisor cannot be 0";
        display.style.fontSize = "28px";
        display.style.paddingBlock = "12px";
      } else {
        result = previous % current;
      }
      break;
    default:
      return;
  }
  if(typeof result === "number"){
    result = ( Math.round(result * 10000) / 10000 );
  }
  currentValue = result.toString();
  previousValue = "";
  operator = null;
  UpdateDisplay();
}

// Event listner on button
buttons.addEventListener("click", (e) => {
  let btn = e.target.closest("button");
  if (!btn) return;

  if (btn.dataset.number) return handleNumber(btn.dataset.number);
  if (btn.dataset.operator) return handleOperator(btn.dataset.operator);
  if (btn.id === "equal") return calculate();
  if (btn.id === "reset") return ClearDisplay();
  if (btn.id === "decimal") return handleDecimal();
});
