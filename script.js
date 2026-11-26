const products = [
  {
    id: "luggage",
    brand: "Travel Edit",
    name: "Weekend Luggage Set",
    description:
      "Lightweight and ready to go. A handy travel set for your next short trip.",
    image: "assets/trend-luggage.png",
    price: 1499,
    oldPrice: 2999,
    discount: "50% OFF",
  },
  {
    id: "backpack",
    brand: "Everyday Carry",
    name: "Adventure Backpack",
    description:
      "A comfortable backpack for classes, day trips and busy weekends.",
    image: "assets/trend-backpack.png",
    price: 899,
    oldPrice: 1799,
    discount: "50% OFF",
  },
  {
    id: "watch",
    brand: "Style Accessories",
    name: "Classic Gold Watch",
    description: "A little shine for everyday outfits and special occasions.",
    image: "assets/trend-watch.png",
    price: 1999,
    oldPrice: 3999,
    discount: "50% OFF",
  },
  {
    id: "skincare",
    brand: "Beauty Picks",
    name: "Daily Skincare Kit",
    description:
      "A simple group of skincare picks to add to your daily routine.",
    image: "assets/trend-skincare.png",
    price: 499,
    oldPrice: 999,
    discount: "50% OFF",
  },
  {
    id: "festive",
    brand: "Festive Edit",
    name: "Celebration Looks",
    description:
      "Dress up for family celebrations, festivals and happy occasions.",
    image: "assets/trend-festive.png",
    price: 1299,
    oldPrice: 2599,
    discount: "50% OFF",
  },
  {
    id: "home",
    brand: "Home Finds",
    name: "Printed Dinnerware Set",
    description: "Decorative plates to make your dining table feel special.",
    image: "assets/trend-home.png",
    price: 799,
    oldPrice: 1599,
    discount: "50% OFF",
  },
];

const cartName = "myntraStudentCart";
let wishlistTotal = 0;
let showOnlyWishlist = false;
let toastTimer;

const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const wishlistButton = document.getElementById("wishlistButton");
const profileButton = document.getElementById("profileButton");
const toast = document.getElementById("toast");

function getCart() {
  const savedCart = localStorage.getItem(cartName);

  if (savedCart === null) {
    return [];
  }

  return JSON.parse(savedCart);
}

function saveCart(cart) {
  localStorage.setItem(cartName, JSON.stringify(cart));
}

function findProduct(productId) {
  let foundProduct = null;

  products.forEach(function (product) {
    if (product.id === productId) {
      foundProduct = product;
    }
  });

  return foundProduct;
}

function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

function updateCheckoutCount() {
  const checkoutCount = document.getElementById("checkoutCount");

  if (checkoutCount === null) {
    return;
  }

  let totalItems = 0;
  const cart = getCart();

  cart.forEach(function (item) {
    totalItems = totalItems + item.quantity;
  });

  checkoutCount.textContent = totalItems;
  checkoutCount.classList.toggle("has-items", totalItems > 0);
}

function showMessage(message) {
  if (toast === null) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);

  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2200);
}

function addToCart(productId, quantity) {
  const cart = getCart();
  let foundItem = false;

  cart.forEach(function (item) {
    if (item.id === productId) {
      item.quantity = item.quantity + quantity;
      foundItem = true;
    }
  });

  if (foundItem === false) {
    cart.push({ id: productId, quantity: quantity });
  }

  saveCart(cart);
  updateCheckoutCount();
  showMessage("Added to your checkout!");
}

if (menuButton !== null) {
  menuButton.addEventListener("click", function () {
    mainNav.classList.toggle("show-menu");

    if (mainNav.classList.contains("show-menu")) {
      menuButton.setAttribute("aria-expanded", "true");
    } else {
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

function filterProducts() {
  const productGrid = document.getElementById("productGrid");

  if (productGrid === null) {
    return;
  }

  const cards = document.querySelectorAll(".product-card");
  const searchText = searchInput.value.toLowerCase().trim();
  const noResults = document.getElementById("noResults");
  let visibleProducts = 0;

  cards.forEach(function (card) {
    const cardText = card.innerText.toLowerCase();
    const extraWords = card.dataset.keywords.toLowerCase();
    const matchesSearch =
      cardText.includes(searchText) || extraWords.includes(searchText);
    const heartButton = card.querySelector(".heart-button");
    const matchesWishlist =
      !showOnlyWishlist || heartButton.classList.contains("is-saved");

    if (matchesSearch && matchesWishlist) {
      card.style.display = "block";
      visibleProducts = visibleProducts + 1;
    } else {
      card.style.display = "none";
    }
  });

  noResults.hidden = visibleProducts > 0;
}

if (searchInput !== null) {
  searchInput.addEventListener("input", filterProducts);
}

if (searchForm !== null) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const productGrid = document.getElementById("productGrid");

    if (productGrid !== null) {
      filterProducts();
      productGrid.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href =
        "index.html?search=" + encodeURIComponent(searchInput.value);
    }
  });
}

if (document.body.dataset.page === "home" && searchInput !== null) {
  const searchWords = new URLSearchParams(window.location.search).get("search");

  if (searchWords !== null) {
    searchInput.value = searchWords;
    filterProducts();
  }
}

// Add the cards to the wishlist. There is an intentional counting mistake here.
document.querySelectorAll(".heart-button").forEach(function (button) {
  button.addEventListener("click", function () {
    button.classList.toggle("is-saved");

    if (button.classList.contains("is-saved")) {
      button.textContent = "♥";
      wishlistTotal = wishlistTotal + 1;
    } else {
      button.textContent = "♡";
    }

    const wishlistCount = document.getElementById("wishlistCount");
    wishlistCount.textContent = wishlistTotal;
    wishlistCount.classList.toggle("has-items", wishlistTotal > 0);

    if (showOnlyWishlist) {
      filterProducts();
    }
  });
});

if (wishlistButton !== null) {
  wishlistButton.addEventListener("click", function () {
    const productGrid = document.getElementById("productGrid");

    if (productGrid === null) {
      window.location.href = "index.html#products";
      return;
    }

    showOnlyWishlist = !showOnlyWishlist;
    filterProducts();
    productGrid.scrollIntoView({ behavior: "smooth" });

    if (showOnlyWishlist && wishlistTotal === 0) {
      showMessage("Tap a heart to save an item first.");
    }
  });
}

if (profileButton !== null) {
  profileButton.addEventListener("click", function () {
    showMessage("Profile sign in is not part of this demo.");
  });
}

updateCheckoutCount();

if (document.body.dataset.page === "product") {
  const productId = new URLSearchParams(window.location.search).get("id");
  let selectedProduct = findProduct(productId);

  if (selectedProduct === null) {
    selectedProduct = products[0];
  }

  document.getElementById("detailImage").src = selectedProduct.image;
  document.getElementById("detailImage").alt = selectedProduct.name;
  document.getElementById("detailBrand").textContent = selectedProduct.brand;
  document.getElementById("detailName").textContent = selectedProduct.name;
  document.getElementById("detailDescription").textContent =
    selectedProduct.description;
  document.getElementById("detailPrice").textContent = formatPrice(
    selectedProduct.price,
  );
  document.getElementById("detailOldPrice").textContent = formatPrice(
    selectedProduct.oldPrice,
  );
  document.getElementById("detailDiscount").textContent =
    "(" + selectedProduct.discount + ")";
  document.getElementById("breadcrumbName").textContent = selectedProduct.name;
  document.title = selectedProduct.name + " | Myntra";

  document
    .getElementById("detailAddButton")
    .addEventListener("click", function () {
      const quantity = Number(document.getElementById("quantitySelect").value);
      addToCart(selectedProduct.id, quantity);
    });
}

// Draw saved products and prices on the checkout page.
function showCheckoutPage() {
  const checkoutItems = document.getElementById("checkoutItems");

  if (checkoutItems === null) {
    return;
  }

  const cart = getCart();
  const checkoutContents = document.getElementById("checkoutContents");
  const emptyCheckout = document.getElementById("emptyCheckout");
  checkoutItems.innerHTML = "";

  if (cart.length === 0) {
    checkoutContents.hidden = true;
    emptyCheckout.hidden = false;
    document.getElementById("subtotal").textContent = "₹0";
    document.getElementById("deliveryFee").textContent = "₹0";
    document.getElementById("grandTotal").textContent = "₹0";
    return;
  }

  checkoutContents.hidden = false;
  emptyCheckout.hidden = true;
  let subtotal = 0;

  cart.forEach(function (cartItem) {
    const product = findProduct(cartItem.id);

    if (product === null) {
      return;
    }

    subtotal = subtotal + product.price * cartItem.quantity;
    const row = document.createElement("article");
    row.className = "checkout-item";
    row.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="checkout-item-info">
                <p>${product.brand}</p>
                <h3>${product.name}</h3>
                <strong>${formatPrice(product.price)}</strong>
                <div class="quantity-controls">
                    <button class="minus-button" type="button" aria-label="Remove one ${product.name}">−</button>
                    <span>${cartItem.quantity}</span>
                    <button class="plus-button" type="button" aria-label="Add one ${product.name}">+</button>
                </div>
            </div>
            <button class="remove-button" type="button" aria-label="Remove ${product.name}">×</button>
        `;

    checkoutItems.appendChild(row);

    row.querySelector(".minus-button").addEventListener("click", function () {
      changeQuantity(product.id, -1);
    });

    row.querySelector(".plus-button").addEventListener("click", function () {
      changeQuantity(product.id, 1);
    });

    row.querySelector(".remove-button").addEventListener("click", function () {
      removeFromCart(product.id);
    });
  });

  let delivery = 99;

  if (subtotal >= 999) {
    delivery = 0;
  }

  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("deliveryFee").textContent =
    delivery === 0 ? "FREE" : formatPrice(delivery);
  document.getElementById("grandTotal").textContent = formatPrice(
    subtotal + delivery,
  );
}

function changeQuantity(productId, amount) {
  const cart = getCart();

  cart.forEach(function (item) {
    if (item.id === productId) {
      item.quantity = item.quantity + amount;
    }
  });

  const updatedCart = cart.filter(function (item) {
    return item.quantity > 0;
  });

  saveCart(updatedCart);
  updateCheckoutCount();
  showCheckoutPage();
}

function removeFromCart(productId) {
  const cart = getCart();
  const updatedCart = cart.filter(function (item) {
    return item.id !== productId;
  });

  saveCart(updatedCart);
  updateCheckoutCount();
  showCheckoutPage();
}

if (document.body.dataset.page === "checkout") {
  showCheckoutPage();

  const checkoutForm = document.getElementById("checkoutForm");
  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (getCart().length === 0) {
      showCheckoutPage();
      return;
    }

    saveCart([]);
    updateCheckoutCount();
    document.getElementById("checkoutContents").hidden = true;
    document.getElementById("emptyCheckout").hidden = true;
    document.getElementById("checkoutSuccess").hidden = false;
  });
}
