// Select elements
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Toggle menu on click
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", !expanded);
});
const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop page reload

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields before submitting.");
    return;
  }

  alert("Thank you! Your message has been sent.");

  contactForm.reset(); // clear form
});
