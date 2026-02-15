// Global State
let currentInput = ""; // Stores the live string for calculation
let history = []; // Array of objects { expression, result, date }
let notes = []; // Array of objects { result, noteText }

/**
 * Switch between Calculator, Unit, History, and Notes tabs
 */
function switchTab(tabName) {
    // Remove active class from all buttons and sections
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    // Add active class to target tab
    document.querySelector(`button[onclick="switchTab('${tabName}')"]`).classList.add('active');
    document.getElementById(`tab-${tabName}`).classList.add('active');
}

/**
 * Append number or operator to display
 */
function appendNum(char) {
    currentInput += char; // Adds character to the logic string
    updateDisplay(); // Updates the UI
}

/**
 * Append scientific function
 */
function appendFunc(func) {
    currentInput += func; // Adds "Math.sin(" or similar
    updateDisplay();
}

/**
 * Removes the last character entered
 */
function backspace() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

/**
 * Clears the entire screen
 */
function clearAll() {
    currentInput = "";
    document.getElementById('main-display').innerText = "0";
    document.getElementById('expression').innerText = "";
}

/**
 * Update the visual displays
 */
function updateDisplay() {
    // Show the "human-readable" version of the expression
    let readable = currentInput.replace(/Math\./g, '').replace(/\*/g, '×').replace(/\//g, '÷');
    document.getElementById('expression').innerText = readable;
}

/**
 * Perform calculation
 */
function calculate() {
    try {
        // Evaluate the string logic. In a real app, use a math parser library for safety.
        let result = eval(currentInput); 
        
        // Handle floating point precision errors (0.1 + 0.2)
        result = parseFloat(result.toFixed(8));

        // Save to history array
        history.push({ 
            expr: document.getElementById('expression').innerText, 
            res: result 
        });

        document.getElementById('main-display').innerText = result;
        renderHistory();
    } catch (e) {
        document.getElementById('main-display').innerText = "Error";
    }
}

/**
 * Unit Conversion Logic
 */
function convertUnits() {
    const val = parseFloat(document.getElementById('unit-input').value);
    const type = document.getElementById('unit-type').value;
    let res = 0;

    if (type === 'km-mi') res = val * 0.621371;
    if (type === 'kg-lb') res = val * 2.20462;
    if (type === 'c-f') res = (val * 9/5) + 32;

    document.getElementById('unit-result').innerText = `Result: ${res.toFixed(2)}`;
}

/**
 * Sorting Logic for the dedicated Arrange Tab
 * @param {string} order - 'asc' or 'desc'
 */
function sortNumbers(order) {
    const input = document.getElementById('arrange-input').value;
    
    // 1. Split string by commas, 2. Remove whitespace, 3. Convert to Numbers
    let numArray = input.split(',')
                        .map(n => parseFloat(n.trim()))
                        .filter(n => !isNaN(n)); // Remove any non-numbers

    if (numArray.length === 0) {
        document.getElementById('arrange-result').innerText = "Please enter valid numbers!";
        return;
    }

    // 4. Perform the sort
    if (order === 'asc') {
        numArray.sort((a, b) => a - b); // Ascending: small to large
    } else {
        numArray.sort((a, b) => b - a); // Descending: large to small
    }

    // 5. Display the result joined by arrows
    document.getElementById('arrange-result').innerHTML = `
        <div class="list-item">Result: ${numArray.join(' → ')}</div>
    `;
}

/**
 * Render history list to UI
 */
function renderHistory() {
    const list = document.getElementById('history-list');
    list.innerHTML = history.map(item => `
        <li class="list-item"><strong>${item.expr}</strong> = ${item.res}</li>
    `).join('');
}

/**
 * Save current result with a custom note
 */
function saveWithNote() {
    const res = document.getElementById('main-display').innerText;
    const msg = prompt("Enter a note for this calculation:");
    if (msg) {
        notes.push({ val: res, text: msg });
        renderNotes();
    }
}

function renderNotes() {
    const list = document.getElementById('notes-list');
    list.innerHTML = notes.map(n => `
        <li class="list-item"><strong>Result ${n.val}:</strong> ${n.text}</li>
    `).join('');
}

/**
 * Expanded Unit Conversion Logic
 */
function convertUnits() {
    // Get the numerical value from the input field
    const val = parseFloat(document.getElementById('unit-input').value);
    // Get the selected conversion type from the dropdown
    const type = document.getElementById('unit-type').value;
    let res = 0;

    // Safety check: if input is not a number, don't calculate
    if (isNaN(val)) {
        document.getElementById('unit-result').innerText = "Please enter a number";
        return;
    }

    // Mathematical formulas for each conversion case
    switch (type) {
        case 'm-km': res = val / 1000; break;
        case 'km-m': res = val * 1000; break;
        case 'ft-m': res = val * 0.3048; break;
        case 'km-mi': res = val * 0.621371; break;
        case 'g-kg': res = val / 1000; break;
        case 'kg-g': res = val * 1000; break;
        case 'kg-lb': res = val * 2.20462; break;
        case 'c-f': res = (val * 9/5) + 32; break;
        case 'f-c': res = (val - 32) * 5/9; break;
        default: res = 0;
    }

    // Display the result rounded to 4 decimal places
    document.getElementById('unit-result').innerText = `Result: ${res.toFixed(4)}`;
}