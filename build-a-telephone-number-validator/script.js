const input = document.getElementById("user-input");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const resultsDiv = document.getElementById("results-div");

function telephoneCheck(str) {
  const regex = /^(1\s?)?(\(\d{3}\)|\d{3})([\s-]?)\d{3}([\s-]?)\d{4}$/;
  return regex.test(str);
}

checkBtn.addEventListener("click", () => {
  const value = input.value.trim();

  if (value === "") {
    alert("Please provide a phone number");
    return;
  }

  if (telephoneCheck(value)) {
    resultsDiv.textContent = `Valid US number: ${value}`;
    resultsDiv.style.color = "green";
  } else {
    resultsDiv.textContent = `Invalid number: ${value}`;
    resultsDiv.style.color = "red";
  }
});

clearBtn.addEventListener("click", () => {
  input.value = "";
  resultsDiv.textContent = "";
});
