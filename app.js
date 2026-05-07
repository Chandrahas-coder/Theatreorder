console.log("app started");

const menu = [
  { id: 1, name: "Classic Popcorn", price: 120, desc: "Fresh buttery popcorn" },
  { id: 2, name: "Coke", price: 60, desc: "Chilled soft drink" },
  { id: 3, name: "Cheese Nachos", price: 150, desc: "Crispy nachos with dip" },
  { id: 4, name: "Veg Puff", price: 80, desc: "Hot and flaky snack" }
];

const state = {};

const menuList = document.getElementById("menuList");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const placeOrderBtn = document.getElementById("placeOrderBtn");

menu.forEach(item => {
  state[item.id] = 0;
});

function renderMenu() {
  menuList.innerHTML = menu.map(item => `
    <div class="menu-card">
      <div class="item-meta">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="item-price">₹${item.price}</div>
      </div>
      <div class="qty-control">
        <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
        <span class="qty-count">${state[item.id]}</span>
        <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
      </div>
    </div>
  `).join("");

  document.querySelectorAll(".qty-btn").forEach(btn => {
    btn.addEventListener("click", handleQty);
  });
}

function handleQty(e) {
  const id = Number(e.target.dataset.id);
  const action = e.target.dataset.action;

  if (action === "increase") state[id]++;
  if (action === "decrease" && state[id] > 0) state[id]--;

  renderMenu();
  renderCart();
}

function getCartData() {
  return menu
    .filter(item => state[item.id] > 0)
    .map(item => ({
      id: item.id,
      name: item.name,
      quantity: state[item.id],
      price: item.price,
      subtotal: state[item.id] * item.price
    }));
}

function renderCart() {
  const cart = getCartData();

  if (!cart.length) {
    cartItems.innerHTML = `<div class="empty-state">No items added yet.</div>`;
    totalPrice.textContent = "₹0";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-row">
      <div>
        <strong>${item.name}</strong><br />
        <small>Qty: ${item.quantity}</small>
      </div>
      <strong>₹${item.subtotal}</strong>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.subtotal, 0);
  totalPrice.textContent = `₹${total}`;
}

placeOrderBtn.addEventListener("click", () => {
  alert("button working");
});

renderMenu();
renderCart();