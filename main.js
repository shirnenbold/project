const todayDate = document.querySelector("#today-date");
if (todayDate) {
  todayDate.textContent = new Intl.DateTimeFormat("mn-MN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());
}

const highlightButton = document.querySelector("#highlight-btn");
const heroBox = document.querySelector("#hero-box");
if (highlightButton && heroBox) {
  highlightButton.addEventListener("click", () => {
    heroBox.classList.toggle("pubg-highlight");
  });
}

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
});
