// Typing Effect
const words = ["Silambarasan", "Professional Editor", "Web Designer"];
const typingSpeed = 100;
const erasingSpeed = 50;
const delayBetweenWords = 1500;

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const textElement = document.getElementById("animated-text");

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!isDeleting && charIndex <= currentWord.length) {
    textElement.textContent = currentWord.substring(0, charIndex++);
    setTimeout(typeEffect, typingSpeed);
  } else if (isDeleting && charIndex >= 0) {
    textElement.textContent = currentWord.substring(0, charIndex--);
    setTimeout(typeEffect, erasingSpeed);
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(typeEffect, delayBetweenWords);
    } else {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeEffect, typingSpeed);
    }
  }
}

document.addEventListener("DOMContentLoaded", typeEffect);

// Animate section titles on every scroll
document.addEventListener("DOMContentLoaded", function () {
  const titles = document.querySelectorAll(".section-title");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
      } else {
        entry.target.classList.remove("animate"); // Remove to re-trigger animation
      }
    });
  }, {
    threshold: 0.5,
  });

  titles.forEach(title => {
    observer.observe(title);
  });
});
