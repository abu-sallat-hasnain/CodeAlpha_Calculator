let displayElement = document.getElementById('display');

// Buttons se input lene ke liye
function input(value) {
    if (displayElement.innerText === '0') {
        displayElement.innerText = value;
    } else {
        displayElement.innerText += value;
    }
}

// Screen saaf karne ke liye
function clearScreen() {
    displayElement.innerText = '0';
}

// Ek ek kar ke mitaane ke liye
function deleteNum() {
    let current = displayElement.innerText;
    if (current.length > 1) {
        displayElement.innerText = current.slice(0, -1);
    } else {
        displayElement.innerText = '0';
    }
}

// Calculation karne ke liye
function calculate() {
    try {
        // eval function math ko calculate karta hai
        let result = eval(displayElement.innerText);
        
        // Agar result decimal mein hai to 4 digits tak fix karein
        if (!Number.isInteger(result)) {
            result = result.toFixed(4);
        }
        
        displayElement.innerText = result;
    } catch (err) {
        displayElement.innerText = "Error";
        setTimeout(() => clearScreen(), 1500);
    }
}