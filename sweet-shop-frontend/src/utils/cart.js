export const getCart = () => {
  return JSON.parse(localStorage.getItem("cart")) || [];
};

export const addToCart = (sweet) => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find((item) => item._id === sweet._id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...sweet, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  window.dispatchEvent(new Event("cartUpdated"));
};

export const clearCart = () => {
  localStorage.removeItem("cart");

  
  window.dispatchEvent(new Event("cartUpdated"));
};
