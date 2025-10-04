const loginInput = document.querySelector("#login");
const passwordInput = document.querySelector("#password");
const submitBtn = document.querySelector("#submitBtn");
const error = document.querySelector("#error");
const form = document.querySelector("form");

let loginInputValue = "";
let passwordInputValue = "";

submitBtn.disabled = true;

const btnDisable = (login, password) => {
  if (login.trim() && password.trim()) {
    submitBtn.disabled = false;
  } else {
    submitBtn.disabled = true;
  }
};

loginInput.addEventListener("input", (e) => {
  loginInputValue = e.target.value;
  btnDisable(loginInputValue, passwordInputValue);
});

passwordInput.addEventListener("input", (e) => {
  passwordInputValue = e.target.value;
  btnDisable(loginInputValue, passwordInputValue);
});

const user = {
  name: "otkirxoja",
  login: "123456",
  password: 123456,
  coin: 381,
  hp: 7000,
  guruh: "nbg-2058",
};


localStorage.setItem("user", JSON.stringify(user));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = JSON.parse(localStorage.getItem("user"));
  if (
    Number(user.password) === Number(passwordInputValue) &&
    user.login === loginInputValue
  ) {
    window.location.href = "http://127.0.0.1:5500/student.html";
  } else {
    error.style.display = "block";
  }
});
