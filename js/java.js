/* function checkAge() {

  let age = document.getElementById("ageInput").value;

  let result = document.getElementById("result");

  if (age >= 18) {
    result.textContent = "You are an adult";
  } else {
    result.textContent = "You are a minor";
  }

} */

  function checkAge() {

  let age = document.getElementById("ageInput").value;

  let result = document.getElementById("result");

  if (age === "") {
    result.textContent = "Please enter your age";
  }

  else if (age >= 18) {
    result.textContent = "You are an adult";
  }

  else {
    result.textContent = "You are a minor";
  }

}