// stephmeyering.com, v2 design
(function () {


  // Fade sections in as they scroll into view.
  var reveals = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  // Contact form (same EmailJS setup and bot checks as before).
  var form = document.getElementById("contact-form");
  if (!form) return;
  var submit = document.getElementById("contact-submit");
  var errorDisplay = document.getElementById("contact-form-errors");
  var formLoadedAt = Date.now();
  if (window.emailjs) window.emailjs.init("user_IyhKBCwNmwjzbr74BXJyi");

  function markSent() {
    form.reset();
    submit.value = "Sent!";
    submit.setAttribute("disabled", "true");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    // Honeypot filled, or submitted impossibly fast: fake success so bots move on.
    var honeypot = document.getElementById("input-website").value;
    if (honeypot || Date.now() - formLoadedAt < 3000) { markSent(); return; }

    var params = {
      name: document.getElementById("input-name").value.trim(),
      email: document.getElementById("input-email").value.trim(),
      message: document.getElementById("input-message").value.trim()
    };
    var missing = Object.keys(params).filter(function (k) { return !params[k]; });
    if (missing.length) {
      errorDisplay.textContent = missing.join(", ") + " can't be blank.";
      setTimeout(function () { errorDisplay.textContent = ""; }, 4000);
      return;
    }
    if (!window.emailjs) {
      errorDisplay.textContent = "Couldn't send right now. Email me instead.";
      return;
    }
    submit.value = "Sending";
    window.emailjs.send("gmail", "portfolio_contact_form", params).then(markSent, function () {
      submit.setAttribute("disabled", "true");
      submit.value = "Failed to send";
      setTimeout(function () {
        submit.value = "Send message";
        submit.removeAttribute("disabled");
      }, 2000);
    });
  });
})();
