(function () {
  var circleLink = document.querySelector("[data-focus-email]");
  var emailInput = document.getElementById("email-input");

  if (circleLink && emailInput) {
    circleLink.addEventListener("click", function (event) {
      event.preventDefault();
      emailInput.focus();
    });
  }

  var brevoForm = document.getElementById("circulo-form");

  if (brevoForm) {
    var successFeedback = document.getElementById("feedback");
    var errorFeedback = document.getElementById("feedback-error");
    var emailField = brevoForm.querySelector("[name='EMAIL']");
    var submitButton = brevoForm.querySelector("[type='submit']");

    function showOnly(element) {
      [successFeedback, errorFeedback].forEach(function (item) {
        if (item) {
          item.classList.toggle("is-visible", item === element);
        }
      });
    }

    brevoForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var email = emailField.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        errorFeedback.textContent = "Digite um e-mail válido para participar do Círculo.";
        showOnly(errorFeedback);
        emailField.focus();
        return;
      }
      emailField.value = email;
      submitButton.disabled = true;

      fetch(brevoForm.action, {
        method: "POST",
        body: new URLSearchParams(new FormData(brevoForm)),
        mode: "no-cors"
      })
        .then(function () {
          submitButton.disabled = false;
          showOnly(successFeedback);
          brevoForm.reset();
        })
        .catch(function () {
          brevoForm.submit();
        });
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
