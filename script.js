(function () {
  var circleLink = document.querySelector("[data-focus-email]");
  var emailInput = document.getElementById("email-input");

  if (circleLink && emailInput) {
    circleLink.addEventListener("click", function (event) {
      event.preventDefault();
      emailInput.focus();
    });
  }

  var brevoFormUrl = "https://a697537a.sibforms.com/serve/MUIFALuT5v1lUdmBJipRq6FOZE5W47WG1PiF6TpVVlc7_2sc0wiMB_jmGrBORQZkVxwGOAELl4j4uUXNf0d998gs2kyb-3eeJW5UahklA4zr6TRr9dHUeWZsjSDorEYtko0BVkv12xRNHRc-CUS45P_53PUrP2cY_F7EQuE_mb2_IQWtmykgAlEGIUUWFd9-lQ4ipNas5XgPmenC7w==";
  var brevoForm = document.querySelector("[data-brevo-form]");

  if (brevoForm) {
    brevoForm.addEventListener("submit", function (event) {
      event.preventDefault();
      window.open(brevoFormUrl, "_blank", "noopener");
      var feedback = document.getElementById(brevoForm.getAttribute("data-brevo-form"));
      if (feedback) {
        feedback.classList.add("is-visible");
        feedback.style.display = "block";
      }
      brevoForm.reset();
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
