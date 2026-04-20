// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Contact form status message
const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");

if (contactForm && contactStatus) {
  contactForm.addEventListener("submit", () => {
    contactStatus.textContent = "Sending...";
  });
}

// Future: YouTube Shorts feed via API (optional expansion)
// async function loadShortsFeed() {
//   const res = await fetch('/api/youtube-shorts'); // your future endpoint
//   const data = await res.json();
//   // Render into #shorts-feed
// }
// loadShortsFeed();
