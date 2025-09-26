const input = document.getElementById("text-input");
const button = document.getElementById("check-btn");
const result = document.getElementById("result");

function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}

button.addEventListener("click", () => {
  const value = input.value.trim();

  if (!value) {
    alert("Please input a value");
    return;
  }

  if (isPalindrome(value)) {
    result.textContent = `"${value}" is a palindrome ✅`;
    result.style.color = "green";
  } else {
    result.textContent = `"${value}" is not a palindrome ❌`;
    result.style.color = "red";
  }
});
