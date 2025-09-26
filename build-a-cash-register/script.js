// Global variables (must be at top level)
let price = 19.5;
let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100]
];

// Currency unit values
const currencyUnit = {
  "PENNY": 0.01,
  "NICKEL": 0.05,
  "DIME": 0.1,
  "QUARTER": 0.25,
  "ONE": 1,
  "FIVE": 5,
  "TEN": 10,
  "TWENTY": 20,
  "ONE HUNDRED": 100
};

// Function to handle cash register logic
function checkCashRegister(price, cash, cid) {
  let changeDue = cash - price;
  let totalCID = parseFloat(cid.reduce((sum, [_, amount]) => sum + amount, 0).toFixed(2));
  
  // Create output object
  let output = { status: '', change: [] };
  
  // Check if cash is less than price
  if (cash < price) {
    alert("Customer does not have enough money to purchase the item");
    return output;
  }
  
  // Check if exact payment
  if (cash === price) {
    return { 
      status: "NO_CHANGE", 
      change: "No change due - customer paid with exact cash" 
    };
  }
  
  // Check if not enough money in drawer
  if (totalCID < changeDue) {
    output.status = "INSUFFICIENT_FUNDS";
    return output;
  }
  
  // Calculate change (highest to lowest)
  let changeArr = [];
  let reversedCid = [...cid].reverse();
  
  for (let [name, amount] of reversedCid) {
    let value = currencyUnit[name];
    let given = 0;
    
    while (changeDue >= value && amount > 0) {
      changeDue = parseFloat((changeDue - value).toFixed(2));
      amount = parseFloat((amount - value).toFixed(2));
      given = parseFloat((given + value).toFixed(2));
    }
    
    if (given > 0) {
      changeArr.push([name, given]);
    }
  }
  
  // Check if exact change couldn't be given
  if (changeDue > 0) {
    output.status = "INSUFFICIENT_FUNDS";
    return output;
  }
  
  // Determine status
  if (totalCID === (cash - price)) {
    output.status = "CLOSED";
    // For CLOSED status, include all denominations (even zeros) in original order
    output.change = cid.map(([name, amount]) => {
      const usedAmount = changeArr.find(item => item[0] === name)?.[1] || 0;
      return [name, usedAmount];
    });
  } else {
    output.status = "OPEN";
    output.change = changeArr; // Already in highest-to-lowest order
  }
  
  return output;
}

// DOM interaction code
document.addEventListener('DOMContentLoaded', function() {
  const cashInput = document.getElementById("cash");
  const purchaseBtn = document.getElementById("purchase-btn");
  const changeDueDisplay = document.getElementById("change-due");

  purchaseBtn.addEventListener("click", () => {
    const cash = parseFloat(cashInput.value);
    
    // Validate input
    if (isNaN(cash)) {
      alert("Please enter a valid number");
      return;
    }
    
    // Process transaction
    const result = checkCashRegister(price, cash, cid);
    
    // Display results
    if (result.status === "NO_CHANGE") {
      changeDueDisplay.textContent = result.change;
    } 
    else if (result.status === "INSUFFICIENT_FUNDS") {
      changeDueDisplay.textContent = "Status: INSUFFICIENT_FUNDS";
    } 
    else if (result.status === "CLOSED") {
      // Format CLOSED status with all denominations
      const changeStr = result.change
        .filter(([_, amount]) => amount > 0) // Only show non-zero amounts
        .map(([name, amount]) => `${name}: $${amount.toFixed(2)}`)
        .join(" ");
      changeDueDisplay.textContent = `Status: CLOSED ${changeStr}`;
    } 
    else if (result.status === "OPEN") {
      // Format OPEN status (already in correct order)
      const changeStr = result.change
        .map(([name, amount]) => `${name}: $${amount.toFixed(2)}`)
        .join(" ");
      changeDueDisplay.textContent = `Status: OPEN ${changeStr}`;
    }
    
    // Clear input
    cashInput.value = "";
  });
});