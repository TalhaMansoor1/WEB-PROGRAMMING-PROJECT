const contactForm = document.querySelector("[data-contact-form]");
const subscribeForm = document.querySelector("[data-subscribe-form]");
const subscribeModalOverlay = document.querySelector("[data-subscribe-modal]");

if (contactForm) {
  contactForm.addEventListener("submit", handleContactSubmit);
}

if (subscribeForm) {
  subscribeForm.addEventListener("submit", handleSubscribeSubmit);
}

function handleContactSubmit(event) {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData.entries());

  fetch("contact_submit.php", {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        alert("Your inquiry has been submitted successfully!");
        contactForm.reset();
      } else {
        alert("There was an error submitting your inquiry. Please try again.");
      }
    })
    .catch(() => {
      alert("Connection issue. Please try again.");
    });
}

function handleSubscribeSubmit(event) {
  event.preventDefault();
  const email = subscribeForm.email.value.trim();

  fetch("subscribe.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ email }),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        alert("Thanks for subscribing!");
        subscribeForm.reset();
        hideSubscribeModal();
      } else {
        alert("Unable to subscribe. Please try again.");
      }
    })
    .catch(() => {
      alert("Connection issue. Please try again.");
    });
}

function hideSubscribeModal() {
  if (subscribeModalOverlay) {
    subscribeModalOverlay.classList.remove("show");
  }
}