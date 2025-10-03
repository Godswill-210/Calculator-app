let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

// Append number/operator
function append(value) {
  if (display.innerText === "0") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

// Clear display
function clearDisplay() {
  display.innerText = "0";
}

// Backspace
function backspace() {
  display.innerText = display.innerText.slice(0, -1) || "0";
}

// Calculate
function calculate() {
  try {
    let expression = display.innerText;
    let result = eval(expression);
    display.innerText = result;

    // Add to history
    let li = document.createElement("li");
    li.textContent = `${expression} = ${result}`;
    historyList.prepend(li);
  } catch {
    display.innerText = "Error";
  }
}

// Clear history
function clearHistory() {
  historyList.innerHTML = "";
}
