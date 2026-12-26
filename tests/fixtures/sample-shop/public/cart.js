function addToCart(id) {
  fetch('/cart', { method: 'POST', body: new URLSearchParams({ id }) });
}
