const darkMode = document.querySelector(".dark-mode");

darkMode.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode-variables");
  darkMode.querySelector("i:nth-child(1)").classList.toggle("active");
  darkMode.querySelector("i:nth-child(2)").classList.toggle("active");
});