// Elements
const ProdContainer = document.getElementById("prod-container");
const cartContainer = document.getElementById("cart-container");
const feedBack = document.getElementById("feedback");
const totalPrice = document.getElementById("totalPrice");

const clearAll = document.getElementById("clearCart");
const sortByPrice = document.getElementById("sortByPrice");
const shoppingCart = [
  { id: 1, name: "Laptop", price: 55000, category: "Electronics", quantity: 1 },
  {
    id: 2,
    name: "Smartphone",
    price: 30000,
    category: "Electronics",
    quantity: 1,
  },
  { id: 3, name: "T-shirt", price: 800, category: "Clothing", quantity: 2 },
  { id: 4, name: "Sneakers", price: 4500, category: "Footwear", quantity: 1 },
  {
    id: 5,
    name: "Cooking Oil",
    price: 200,
    category: "Groceries",
    quantity: 3,
  },
  { id: 6, name: "Notebook", price: 50, category: "Stationery", quantity: 5 },
  // Add more products as needed
];

shoppingCart.forEach((product) => {
  const divEle = document.createElement("div");
  divEle.className = "prod-class";
  divEle.innerHTML = `
    <p>${product.name} - Rs: ${product.price} - ${product.category}</p>
    <button onclick="addToCart(${product.id})" class="addToCart-btn">Add to cart</button>`;
  ProdContainer.appendChild(divEle);
});

let cartProducts = [];

function addToCart(productId) {
  const cartProduct = shoppingCart.find(
    (currProd) => currProd.id === productId
  );

  const isContain = cartProducts.some((prod) => prod.id === productId);
  if (isContain) {
    feedBack.textContent = updateFeedback(
      `${cartProduct.name} is already added`,
      "error"
    );
    return;
  }

  cartProducts.push(cartProduct);

  renderCart();
  feedBack.textContent = updateFeedback(
    `${cartProduct.name} added successfully`,
    "success"
  );

  const total = cartProducts.reduce((sum, prod) => sum + prod.price, 0); // Add an initial value of 0
  totalPrice.textContent = `Total: Rs ${total}`;
}

function removeFromCart(productId) {
  cartProducts = cartProducts.filter((currProd) => currProd.id !== productId);
  renderCart();
  feedBack.textContent = updateFeedback(
    `Product removed successfully`,
    "success"
  );

  const total = cartProducts.reduce((sum, prod) => sum - prod.price, 0); // Add an initial value of 0
  totalPrice.textContent = `Total: Rs ${Math.abs(total)}`;
}

function renderCart() {
  cartContainer.innerHTML = ""; // Clear cart DOM
  cartProducts.forEach((cartProduct) => {
    const divEle2 = document.createElement("div");
    divEle2.className = "prod-class";
    divEle2.innerHTML = `
      <p>${cartProduct.name} - Rs: ${cartProduct.price} - ${cartProduct.category}</p>
      <button onclick="removeFromCart(${cartProduct.id})" class="addToCart-btn">Remove</button>`;
    cartContainer.appendChild(divEle2);
  });
}

function updateFeedback(msg, type) {
  feedBack.style.display = "block";
  if (type === "success") {
    feedBack.style.color = "green";
  }
  if (type === "error") {
    feedBack.style.color = "red";
  }
  feedBack.textContent = msg;

  setTimeout(() => {
    feedBack.style.display = "none";
  }, 2000);

  return msg;
}

function clearCart() {
  cartProducts = [];
  cartContainer.innerHTML = ""; // Clear cart
  feedBack.textContent = updateFeedback("Cart cleared!", "success");
}

clearAll.addEventListener("click", () => {
  if (cartProducts.length == 0) {
    feedBack.textContent = updateFeedback(
      "No Items available in your cart!",
      "error"
    );
    return;
  }
  cartProducts = cartProducts.filter((value) => {
    return value === undefined;
  });
  renderCart();
  feedBack.textContent = updateFeedback(
    `Products removed successfully`,
    "success"
  );

  const total = cartProducts.reduce((sum, prod) => sum - prod.price, 0); // Add an initial value of 0
  totalPrice.textContent = `Total: Rs ${Math.abs(total)}`;
});

sortByPrice.addEventListener("click", () => {
  if (cartProducts.length == 0) {
    feedBack.textContent = updateFeedback(
      "No Items available in your cart!",
      "error"
    );
    return;
  }
  cartProducts = cartProducts.sort((a, b) => {
    return a.price - b.price; // Explicitly return the comparison value
  });
  renderCart(); // Update the cart display
  feedBack.textContent = updateFeedback(
    `Products sorted by price successfully`,
    "success"
  );
});
