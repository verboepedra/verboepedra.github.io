(function () {
  var circleLink = document.querySelector("[data-focus-email]");
  var emailInput = document.getElementById("email-input");

  if (circleLink && emailInput) {
    circleLink.addEventListener("click", function (event) {
      event.preventDefault();
      emailInput.focus();
    });
  }

  var forms = document.querySelectorAll("[data-feedback-form]");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var targetId = form.getAttribute("data-feedback-form");
      var feedback = document.getElementById(targetId);
      if (feedback) {
        feedback.classList.add("is-visible");
        feedback.style.display = "block";
      }
      form.reset();
    });
  });
})();
