document.addEventListener("DOMContentLoaded", () => {
  const productList = document.getElementById("product-list");
  const cartList = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotalMessage = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkOut = document.getElementById("checkout-btn");

  // ✅ Load cart from localStorage instead of empty array
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const products = [
    { id: 1, name: "Product 1", price: 499.99 },
    { id: 2, name: "Product 2", price: 599.99 },
    { id: 3, name: "Product 3", price: 699.99 },
  ];

  // ✅ Function to save cart to localStorage
  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  // Render products
  products.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
            <span>${product.name}-  ₹${product.price.toFixed(2)}</span>
            <button data-id="${product.id}">Add to cart</button>
        `;
    productList.appendChild(div);
  });

  // Add to cart
  productList.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target.tagName === "BUTTON") {
      const productID = parseInt(e.target.getAttribute("data-id"));
      const product = products.find((t) => t.id === productID);
      if (product) addToCart(product);
    }
  });

  function addToCart(product) {
    cart.push(product);
    saveCart(); // ✅ Save
    renderCart();
  }

  function renderCart() {
    let totalPrice = 0;
    cartList.innerHTML = "";

    if (cart.length > 0) {
      emptyCartMessage.classList.add("hidden");
      cartTotalMessage.classList.remove("hidden");

      cart.forEach((item) => {
        const cartDisplayDiv = document.createElement("div");
        cartDisplayDiv.innerHTML = `
                    <span>${item.name} - ₹${item.price.toFixed(2)}</span>
                    <button data-id="${item.id}">remove</button>
                `;
        cartList.appendChild(cartDisplayDiv);
        totalPrice += item.price;

        // ✅ Remove item correctly by ID
        const removeBtn = cartDisplayDiv.querySelector("button");
        removeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = parseInt(e.target.getAttribute("data-id"));
          const index = cart.findIndex((p) => p.id === id);
          if (index > -1) {
            cart.splice(index, 1);
            saveCart(); // ✅ Save
            renderCart();
          }
        });
      });

      totalPriceDisplay.innerText = totalPrice.toFixed(2);
    } else {
      emptyCartMessage.classList.remove("hidden");
      cartTotalMessage.classList.add("hidden");
      totalPriceDisplay.innerText = "0.00";
    }
  }

  // Checkout
  checkOut.addEventListener("click", () => {
    cart.length = 0;
    saveCart(); // ✅ Clear from storage
    alert("Checkout Successful");
    renderCart();
  });

  // ✅ Load cart when page starts
  renderCart();
});
