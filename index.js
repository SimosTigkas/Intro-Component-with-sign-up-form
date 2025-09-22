const form = document.getElementById("signup-form");
const inputGroups = form.querySelectorAll(".input-group");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  inputGroups.forEach((group) => {
    const input = group.querySelector("input");
    const errorIcon = group.querySelector(".error-icon");
    const errorMessage = group.querySelector(".error-message");

    if (!input.value.trim()) {
      input.classList.add("error-input");
      errorIcon.classList.add("show-error");
      errorMessage.classList.add("show-error");
      isValid = false;
    }
    else if (input.type === "email" && !emailIsValid(input.value)) {
      input.classList.add("error-input");
      errorIcon.classList.add("show-error");
      errorMessage.classList.add("show-error");
      isValid = false;
    }
    else {
      input.classList.remove("error-input");
      errorIcon.classList.remove("show-error");
      errorMessage.classList.remove("show-error");
    }
  });
  if (isValid)
    form.submit();
});

function emailIsValid(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}