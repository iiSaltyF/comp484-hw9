/* ## Part 1: Date Display */
// obj that 'holds' today's info
const today = new Date();

// pulling needed info
let month = today.getMonth() + 1;
let day = today.getDate();
let year = today.getFullYear();

// parsing it
month = String(month).padStart(2, "0");
day = String(day).padStart(2, "0");

// displaying it by id
document.getElementById("current-date").textContent = `Today is ${month}/${day}/${year}`;


/* ## Part 2: Number Conversion and Validation */
let w = "3.1415"
let x = "1234"
let y = "Salty"
let z = "9876"

const results = document.getElementById("results");

function showValueInfo(value) {
    const converted = Number(value);

    const item = document.createElement("li");
    item.textContent =
        `Original value (String): "${value}" 
        -> Converted: ${converted} 
        -> isNaN: ${Number.isNaN(converted)} 
        -> isInteger: ${Number.isInteger(converted)}`;
    results.appendChild(item);
}

showValueInfo(w);
showValueInfo(x);
showValueInfo(y);
showValueInfo(z);

/* ## Part 3: Number Formatting and Math Results */
function calculateTotal() {
    const itemPrice = Number(document.getElementById("item-price").value);
    const taxRate = Number(document.getElementById("tax-rate").value) / 100;
    const shippingCost = Number(document.getElementById("shipping-cost").value);

    const subtotal = itemPrice + shippingCost;
    const taxAmount = itemPrice * taxRate;
    const totalCost = subtotal + taxAmount;

    document.getElementById("math-results").innerHTML = 
    `Subtotal (addition): $${subtotal.toFixed(2)}<br>
    Tax amount (multiplication): $${taxAmount.toFixed(2)}<br>
    Total cost: $${totalCost.toFixed(2)}`;
}

document.getElementById("calculate-btn").addEventListener("click", calculateTotal);