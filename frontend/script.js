const productList = document.getElementById('products');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
let total = 0;

function addToCart(product) {
  const item = document.createElement('li');
  item.textContent = `${product.name}: $${product.price.toFixed(2)}`;
  cartItems.appendChild(item);
  total += product.price;
  cartTotal.textContent = total.toFixed(2);
}

function renderProduct(product) {
  const card = document.createElement('div');
  card.className = 'product';

  const name = document.createElement('h2');
  name.textContent = product.name;
  const price = document.createElement('p');
  price.textContent = `$${product.price.toFixed(2)}`;
  const button = document.createElement('button');
  button.className = 'add-to-cart';
  button.textContent = 'Add to Cart';
  button.addEventListener('click', () => addToCart(product));

  card.append(name, price, button);
  productList.appendChild(card);
}

fetch('/api/products')
  .then((response) => response.json())
  .then((products) => products.forEach(renderProduct))
  .catch(() => {
    productList.textContent = 'Could not load products.';
  });
