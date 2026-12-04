document.addEventListener("DOMContentLoaded", function () {
  const radios = Array.from(document.querySelectorAll('.slides input[type="radio"]'));

  if (radios.length === 0) {
    return;
  }

  let count = 0;
  const checkedRadio = radios.findIndex((radio) => radio.checked);
  if (checkedRadio !== -1) {
    count = checkedRadio;
  } else {
    radios[count].checked = true;
  }

  function nextImage() {
    count = (count + 1) % radios.length;
    radios[count].checked = true;
  }

  let intervalId = window.setInterval(nextImage, 5000);

  radios.forEach((radio, index) => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        count = index;
      }
    });
  });

  const slider = document.querySelector(".slider");
  if (slider) {
    slider.addEventListener("mouseenter", () => {
      window.clearInterval(intervalId);
    });

    slider.addEventListener("mouseleave", () => {
      window.clearInterval(intervalId);
      intervalId = window.setInterval(nextImage, 5000);
    });
  }
});