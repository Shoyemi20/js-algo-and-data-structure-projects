const input = document.getElementById("number");
const button = document.getElementById("convert-btn");
const output = document.getElementById("output");

function convertToRoman(num) {
  if (num <= 0 || num >= 4000) {
    return "Please enter a number between 1 and 3999";
  }

  const romanNumerals = [
    { value: 1000, numeral: "M" },
    { value: 900, numeral: "CM" },
    { value: 500, numeral: "D" },
    { value: 400, numeral: "CD" },
    { value: 100, numeral: "C" },
    { value: 90, numeral: "XC" },
    { value: 50, numeral: "L" },
    { value: 40, numeral: "XL" },
    { value: 10, numeral: "X" },
    { value: 9, numeral: "IX" },
    { value: 5, numeral: "V" },
    { value: 4, numeral: "IV" },
    { value: 1, numeral: "I" }
  ];

  let result = "";
  for (let i = 0; i < romanNumerals.length; i++) {
    while (num >= romanNumerals[i].value) {
      result += romanNumerals[i].numeral;
      num -= romanNumerals[i].value;
    }
  }
  return result;
}

button.addEventListener("click", () => {
  const value = parseInt(input.value);

  if (isNaN(value)) {
    alert("Please enter a valid number");
    return;
  }

  output.textContent = convertToRoman(value);
});
