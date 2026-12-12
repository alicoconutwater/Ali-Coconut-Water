// Ali Coconut Water - WhatsApp ordering
// WhatsApp number format: country code + number, digits only.
// Current configured number assumes India (+91) for the number supplied.
const WHATSAPP_NUMBER = "917031862041";

const orderForm = document.getElementById("orderForm");
const orderTypeInput = document.getElementById("orderType");
const occasionField = document.getElementById("occasionField");
const dateField = document.getElementById("dateField");
const occasionInput = document.getElementById("occasion");
const eventDateInput = document.getElementById("eventDate");
const formTitle = document.getElementById("formTitle");
const quantityHelp = document.getElementById("quantityHelp");
const formError = document.getElementById("formError");
const typeCards = document.querySelectorAll("[data-order-type]");

document.getElementById("year").textContent = new Date().getFullYear();

// Prevent selecting an event date in the past.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);
eventDateInput.min = localToday;

function setOrderType(type) {
  const isFunction = type === "function";
  orderTypeInput.value = type;
  occasionField.hidden = !isFunction;
  dateField.hidden = !isFunction;
  occasionInput.required = isFunction;
  eventDateInput.required = isFunction;
  formTitle.textContent = isFunction ? "Wedding & function order" : "Regular coconut order";
  quantityHelp.textContent = isFunction ? "Estimated number of coconuts" : "Number of coconuts";

  typeCards.forEach((card) => {
    const active = card.dataset.orderType === type;
    card.classList.toggle("active", active);
    card.setAttribute("aria-pressed", String(active));
  });
  formError.textContent = "";
}

typeCards.forEach((card) => {
  card.addEventListener("click", () => setOrderType(card.dataset.orderType));
});

function formatDate(dateString) {
  if (!dateString) return "Not applicable";
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.textContent = "";

  if (!orderForm.reportValidity()) return;

  // Check the configured business number before redirecting.
  if (!/^[1-9]\d{7,14}$/.test(WHATSAPP_NUMBER)) {
    formError.textContent = "The WhatsApp business number is not configured correctly. Please contact the website owner.";
    return;
  }

  const isFunction = orderTypeInput.value === "function";
  const name = document.getElementById("customerName").value.trim();
  const quantity = Number(document.getElementById("quantity").value);
  const address = document.getElementById("address").value.trim();
  const notes = document.getElementById("notes").value.trim();

  if (!name || !address || !Number.isInteger(quantity) || quantity < 1 || quantity > 10000) {
    formError.textContent = "Please enter your name, a valid quantity and delivery location.";
    return;
  }

  if (isFunction && (!occasionInput.value || !eventDateInput.value)) {
    formError.textContent = "Please select the function type and event date.";
    return;
  }

  const lines = [
    "🥥 *ALI COCONUT WATER - NEW ORDER*",
    "",
    `*Customer name:* ${name}`,
    `*Order type:* ${isFunction ? "Wedding / Function / Bulk Order" : "Regular Order"}`,
    `*Quantity:* ${quantity} coconut${quantity === 1 ? "" : "s"}`
  ];

  if (isFunction) {
    lines.push(
      `*Function:* ${occasionInput.value}`,
      `*Event date:* ${formatDate(eventDateInput.value)}`
    );
  }

  lines.push(
    `*Delivery location:* ${address}`,
    `*Additional instructions:* ${notes || "None"}`,
    "",
    "Please confirm availability and pricing.",
    "Thank you!"
  );

  const message = lines.join("\n");
  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  // WhatsApp opens with a prepared message; the customer must press Send.
  window.location.href = whatsappURL;
});

// Floating chat shortcut opens a blank WhatsApp conversation.
document.getElementById("floatingWhatsApp").href =
  `https://wa.me/${WHATSAPP_NUMBER}`;
