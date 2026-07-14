/* ==========================
THE STRING THEORY
script.js
========================== */

let cart = [];
let quantity = 1;
let currentProduct = "";
let currentPrice = "";
let currentColour = "White";

let selectedWrap = "";
let selectedWrapPrice = "";

let customType = "";
let selectedBeads = [];

let giftStepNumber = 0;

// ---------- PRODUCT ----------

function openProduct(name, price) {
  currentProduct = name;
  currentPrice = price;
  quantity = 1;

  document.getElementById("qty").innerText = quantity;
  document.getElementById("productName").innerText = name;
  document.getElementById("productPrice").innerText = price;

  document.getElementById("productModal").style.display = "flex";

  loadColour("white");
  resetGift();
}

function closeProduct() {
  document.getElementById("productModal").style.display = "none";
}

function increaseQty() {
  quantity++;
  document.getElementById("qty").innerText = quantity;
}

function decreaseQty() {
  if (quantity > 1) {
    quantity--;
    document.getElementById("qty").innerText = quantity;
  }
}

function changeImage(src) {
  document.getElementById("mainImage").src = src;
}

function changeColour(colour) {
  currentColour = colour;
  loadColour(colour);
}

function loadColour(colour) {
  for (let i = 1; i <= 6; i++) {
    document.getElementById("thumb" + i).src = `images/${currentProduct
      .toLowerCase()
      .replace(/ /g, "")
      .replace("#", "")}/${colour}/${i}.jpg`;
  }

  document.getElementById("mainImage").src =
    document.getElementById("thumb1").src;
}

// ---------- CART ----------

function addToCart() {
  cart.push({
    product: currentProduct,
    price: currentPrice,
    colour: currentColour,
    quantity: quantity,
    giftWrap: selectedWrap,
  });

  document.getElementById("cartCount").innerText = cart.length;

  renderCart();

  closeProduct();
}

function renderCart() {
  const list = document.getElementById("cartItems");

  list.innerHTML = "";

  cart.forEach((item) => {
    const li = document.createElement("li");

    li.innerHTML = `
<b>${item.product}</b><br>
Colour: ${item.colour}<br>
Quantity: ${item.quantity}<br>
Gift Wrap: ${item.giftWrap || "None"}
`;

    list.appendChild(li);
  });
}

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("open");
}

// ---------- GIFT ----------

function resetGift() {
  giftStepNumber = 0;

  selectedWrap = "";

  document.getElementById("giftMessage").innerText = "";

  document.getElementById("giftWraps").style.display = "none";

  document.getElementById("giftBox").classList.remove("open");
}

function giftStep() {
  giftStepNumber++;

  const box = document.getElementById("giftBox");
  const text = document.getElementById("giftMessage");

  if (giftStepNumber == 1) {
    box.classList.add("open");
  } else if (giftStepNumber == 2) {
    text.innerText = "Do you want to gift these to someone?";
  } else if (giftStepNumber == 3) {
    text.innerText = "Awwhh that's soo cute!";
  } else if (giftStepNumber == 4) {
    text.innerText = "Well, it's the thought that matters.";
  } else {
    document.getElementById("giftWraps").style.display = "grid";

    document.getElementById("giftWraps").scrollIntoView({
      behavior: "smooth",
    });
  }
}

function selectWrap(name) {
  selectedWrap = name;
}

// ---------- BUY NOW ----------

function buyNow() {
  const message = `Hi!

I'd like to order.

Product: ${currentProduct}

Colour: ${currentColour}

Quantity: ${quantity}

Gift Wrap: ${selectedWrap || "None"}`;

  window.open(
    `https://wa.me/YOURNUMBER?text=${encodeURIComponent(message)}`,

    "_blank"
  );
}

// ---------- CUSTOM ----------

function selectCustomType(type) {
  customType = type;
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".colour-circle").forEach((circle) => {
    circle.addEventListener("click", function () {
      this.classList.toggle("selected");

      const colour = this.dataset.colour;

      if (!colour) return;

      if (selectedBeads.includes(colour)) {
        selectedBeads = selectedBeads.filter((c) => c !== colour);
      } else {
        selectedBeads.push(colour);
      }
    });
  });
});

function sendCustomOrder() {
  const note = document.getElementById("customMessage").value;

  const message = `Hi!

I'd like a custom order.

Type:
${customType}

Bead Colours:
${selectedBeads.join(", ")}

Customisation:
${note}`;

  window.open(
    `https://wa.me/YOURNUMBER?text=${encodeURIComponent(message)}`,

    "_blank"
  );
}

// ---------- CHECKOUT ----------

function checkoutWhatsApp() {
  let message = "Hi! I'd like to order:\n\n";

  cart.forEach((item) => {
    message += `${item.product}
Colour: ${item.colour}
Quantity: ${item.quantity}
Gift Wrap: ${item.giftWrap || "None"}

`;
  });

  window.open(
    `https://wa.me/YOURNUMBER?text=${encodeURIComponent(message)}`,

    "_blank"
  );
}

// ---------- CLOSE MODAL ----------

window.onclick = function (event) {
  const modal = document.getElementById("productModal");

  if (event.target === modal) {
    closeProduct();
  }
};
