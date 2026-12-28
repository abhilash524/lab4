// Campus Canteen Ordering System

// Food menu items
let menuItems = [
  { id: 1, name: "Veg Meals", category: "Meals", price: 80 },
  { id: 2, name: "Chicken Biryani", category: "Meals", price: 130 },
  { id: 3, name: "Masala Dosa", category: "Meals", price: 60 },
  { id: 4, name: "Veg Sandwich", category: "Snacks", price: 45 },
  { id: 5, name: "Samosa", category: "Snacks", price: 20 },
  { id: 6, name: "French Fries", category: "Snacks", price: 55 },
  { id: 7, name: "Cold Coffee", category: "Drinks", price: 50 },
  { id: 8, name: "Fresh Lime", category: "Drinks", price: 25 },
  { id: 9, name: "Water Bottle", category: "Drinks", price: 20 },
];

let cart = [];
let couponApplied = false;
let completedOrders = 0;
let GST_RATE = 0.05;

// 1. TYPEWRITER.JS

let writer = new Typewriter("#typewriter", {
  loop: true,
  delay: 50,
});

writer
  .typeString("Welcome to Campus Canteen!")
  .pauseFor(1500)
  .deleteAll()
  .typeString("Fresh Food, Happy Mood!")
  .pauseFor(1500)
  .deleteAll()
  .start();

// 2. PARTICLES.JS

particlesJS("particles-js", {
  particles: {
    number: {
      value: 60,
    },
    color: {
      value: red,
    },
    shape: {
      type: "square",
    },
    opacity: {
      value: 0.5,
    },
    size: {
      value: 3,
    },
    line_linked: {
      enable: true,
      distance: 50,
      color: green,
      opacity: 0.3,
      width: 1,
    },
    move: {
      enable: true,
      speed: 2,
    },
  },

  interactivity: {
    events: {
      onhover: {
        enable: true,
        mode: "grab",
      },
      onclick: {
        enable: true,
        mode: "push",
      },
    },
  },

  retina_detect: true,
});

// Display food menu

function displayMenu(category = "All") {
  let menuGrid = document.getElementById("menu-grid");

  menuGrid.innerHTML = "";

  for (let item of menuItems) {
    if (category === "All" || item.category === category) {
      menuGrid.innerHTML += `
                <div class="food-card" data-tilt>
                    <h2>${item.emoji}</h2>
                    <h3>${item.name}</h3>
                    <p>Category: ${item.category}</p>
                    <h4>₹${item.price}</h4>

                    <button onclick="addToCart(${item.id})">
                        Add to Cart
                    </button>
                </div>
            `;
    }
  }

  // 3. VANILLA TILT.JS

  VanillaTilt.init(document.querySelectorAll(".food-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.3,
  });
}

// Add food to cart

function addToCart(id) {
  let item = menuItems.find((food) => food.id === id);

  let cartItem = cart.find((food) => food.id === id);

  if (cartItem) {
    cartItem.quantity++;
  } else {
    cart.push({
      ...item,
      quantity: 1,
    });
  }

  renderCart();
}

// Change quantity

function changeQuantity(id, change) {
  let item = cart.find((food) => food.id === id);

  if (item) {
    item.quantity += change;

    if (item.quantity <= 0) {
      cart = cart.filter((food) => food.id !== id);
    }
  }

  renderCart();
}

// Display cart items

function renderCart() {
  let cartItems = document.getElementById("cart-items");

  cartItems.innerHTML = "";

  let count = 0;

  for (let item of cart) {
    count += item.quantity;

    cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>

                <button onclick="changeQuantity(${item.id}, -1)">-</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>

                <span>₹${item.price * item.quantity}</span>
            </div>
        `;
  }

  document.getElementById("cart-count").innerText = count;

  updateBill();
}

// Calculate subtotal

function calculateSubtotal() {
  let subtotal = 0;

  for (let item of cart) {
    subtotal += item.price * item.quantity;
  }

  return subtotal;
}

// Calculate bill

function updateBill() {
  let subtotal = calculateSubtotal();

  let discount = 0;

  if (couponApplied) {
    discount = subtotal * 0.1;
  }

  let gst = (subtotal - discount) * GST_RATE;

  let total = subtotal - discount + gst;

  document.getElementById("subtotal").innerText = "₹" + subtotal.toFixed(2);

  document.getElementById("discount").innerText = "₹" + discount.toFixed(2);

  document.getElementById("gst").innerText = "₹" + gst.toFixed(2);

  document.getElementById("total").innerText = "₹" + total.toFixed(2);
}

// Apply coupon

function applyCoupon() {
  let code = prompt("Enter coupon code:");

  if (code === "CAMPUS10") {
    couponApplied = true;

    alert("10% discount applied!");

    updateBill();
  } else {
    alert("Invalid coupon code!");
  }
}

// Clear cart

function clearCart() {
  cart = [];

  couponApplied = false;

  renderCart();
}

// Place order

function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!");

    return;
  }

  completedOrders++;

  let total = document.getElementById("total").innerText;

  let history = document.getElementById("order-history");

  history.innerHTML =
    `
        <p>Order ${completedOrders} completed successfully!
        Total: ${total}</p>
    ` + history.innerHTML;

  alert("Your order has been placed successfully!");

  clearCart();
}

// Initial display

displayMenu();

renderCart();
