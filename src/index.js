import Handlebars from "handlebars";
import "./styles.css";
import rawTemplate from "./templates/products.hbs?raw";
import { initialProducts } from "../data.js";

const form = document.querySelector("#product-form");
const list = document.querySelector("#products-list");

const renderTemplate = Handlebars.compile(rawTemplate);

let products = Array.isArray(initialProducts)
  ? initialProducts.map((item, idx) => ({
      id: item.id ?? `${Date.now()}-${idx}`,
      name: String(item.name ?? ""),
      price: Number(item.price ?? 0),
      description: String(item.description ?? ""),
    }))
  : [];

function render() {
  list.innerHTML = renderTemplate({ products });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = String(formData.get("name") ?? "").trim();
  const price = Number(formData.get("price"));
  const description = String(formData.get("description") ?? "").trim();

  if (!name || Number.isNaN(price) || price < 0 || !description) {
    return;
  }

  products = [
    ...products,
    {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      price,
      description,
    },
  ];

  form.reset();
  render();
});

list.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest('[data-action="delete"]');
  if (!deleteBtn) {
    return;
  }

  const card = deleteBtn.closest("[data-id]");
  const productId = card?.dataset.id;
  if (!productId) {
    return;
  }

  products = products.filter((item) => String(item.id) !== String(productId));
  render();
});

render();
