// Rebirth Garage (sample): Service Builder.
// Ticking a service updates "Your build", the demo estimate and the WhatsApp link.
// All prices are demo prices, not real.

const form = document.getElementById("builder");
const boxes = form.querySelectorAll('input[type="checkbox"]');
const list = document.getElementById("build-list");
const emptyNote = document.getElementById("build-empty");
const total = document.getElementById("est-total");
const whatsappLinks = document.querySelectorAll(".js-wa");

// Number with thousands separators, Malaysian style: 1,200
function num(amount) {
  return amount.toLocaleString("en-MY");
}

// The estimate text: currency once, e.g. "RM 300 to 550"
function range(min, max) {
  return "RM " + num(min) + " to " + num(max);
}

function update() {
  let min = 0;
  let max = 0;
  const names = [];

  list.textContent = ""; // clear the list, then add one line per ticked service

  boxes.forEach(function (box) {
    if (box.checked) {
      names.push(box.value);
      min += Number(box.dataset.min);
      max += Number(box.dataset.max);

      const item = document.createElement("li");
      item.textContent = box.value;
      list.appendChild(item);
    }
  });

  emptyNote.hidden = names.length > 0;
  total.textContent =
    names.length > 0 ? range(min, max) : "Pick a service to see an estimate";

  // The WhatsApp message lists exactly the ticked services
  let message = "Hi Rebirth Garage (sample), I would like to ask about your services.";
  if (names.length > 0) {
    message =
      "Hi Rebirth Garage (sample), I would like a quote for: " +
      names.join(", ") +
      ". Estimate (demo prices): " +
      range(min, max) +
      ".";
  }

  whatsappLinks.forEach(function (link) {
    link.href = "https://wa.me/?text=" + encodeURIComponent(message);
  });
}

boxes.forEach(function (box) {
  box.addEventListener("change", update);
});

form.addEventListener("submit", function (event) {
  event.preventDefault(); // there is no submit button; this keeps Enter from reloading the page
});

update();
