// Reveal sections as they enter the viewport.
const fadeSections = document.querySelectorAll(".fade-section");

const revealSection = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
};

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(revealSection, {
    threshold: 0.16
  });

  fadeSections.forEach((section) => sectionObserver.observe(section));
} else {
  fadeSections.forEach((section) => section.classList.add("visible"));
}

// Keep the static contact form friendly without sending data anywhere.
const contactForm = document.querySelector("#contactForm");
const formNote = document.querySelector("#formNote");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      formNote.textContent = "Please complete the required fields.";
      return;
    }

    contactForm.reset();
    contactForm.classList.remove("was-validated");
formNote.textContent =
"Thank you! Your enquiry has been recorded locally.";
  });
}
