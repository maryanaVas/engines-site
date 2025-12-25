document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("lead-form");
  const phoneInput = document.getElementById("phone");

  function setCursor(pos, elem) {
    elem.focus();
    if (elem.setSelectionRange) {
      elem.setSelectionRange(pos, pos);
    }
  }

  function maskPhone(event) {
    let matrix = "+7 (___) ___-__-__";
    let i = 0;
    let def = matrix.replace(/\D/g, "");
    let val = phoneInput.value.replace(/\D/g, "");

    if (def.length >= val.length) {
      val = def;
    }

    phoneInput.value = matrix.replace(/./g, function (a) {
      return /[_\d]/.test(a) && i < val.length
        ? val.charAt(i++)
        : i >= val.length
        ? ""
        : a;
    });

    if (event.type === "blur") {
      if (phoneInput.value.length < 18) {
        phoneInput.value = "";
      }
    } else {
      setCursor(phoneInput.value.length, phoneInput);
    }
  }

  phoneInput.addEventListener("input", maskPhone);
  phoneInput.addEventListener("focus", maskPhone);
  phoneInput.addEventListener("blur", maskPhone);

  form.addEventListener("submit", (e) => {
    if (phoneInput.value.length < 18) {
      e.preventDefault();
      phoneInput.classList.add("input-error");
      alert("Введите корректный номер телефона");
    }
  });
});
