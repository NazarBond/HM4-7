import Handlebars from 'handlebars';
import productsRawTemplate from './templates/products.hbs?raw';
import { products as initialProducts } from '../data.js';

const productsTemplate = Handlebars.compile(productsRawTemplate);

const rootEl = document.getElementById('products-root');
const formEl = document.getElementById('add-product-form');

// Стан лише в пам'яті — без localStorage
let state = initialProducts.map((item) => ({ ...item }));

function render() {
  rootEl.innerHTML = productsTemplate({ products: state });
}

function handleAddProduct(event) {
  event.preventDefault();

  const formData = new FormData(formEl);
  const name = String(formData.get('name') || '').trim();
  const price = Number(formData.get('price'));
  const description = String(formData.get('description') || '').trim();

  if (!name || Number.isNaN(price) || !description) {
    return;
  }

  const nextId =
    state.length > 0 ? Math.max(...state.map((item) => item.id)) + 1 : 1;

  state = [...state, { id: nextId, name, price, description }];
  formEl.reset();
  render();
}

function handleDeleteProduct(event) {
  const deleteBtn = event.target.closest('[data-action="delete"]');
  if (!deleteBtn) {
    return;
  }

  const id = Number(deleteBtn.dataset.id);
  state = state.filter((item) => item.id !== id);
  render();
}

formEl.addEventListener('submit', handleAddProduct);
rootEl.addEventListener('click', handleDeleteProduct);

render();
