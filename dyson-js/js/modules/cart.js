import products from "../data/products.js";

// Хранилище состояния корзины
const cartItems = [];

// Форматирование стоимости
function formatPrice(price) {
	return price.toLocaleString("ru-RU");
}

// Получение общего количества товаров
function getCartCount() {
	return cartItems.reduce((total, item) => total + item.quantity, 0);
}

// Получение общей стоимости корзины
function getCartTotal() {
	return cartItems.reduce((total, item) => {
		const product = products.find((product) => product.id === item.productId);
		return total + product.price * item.quantity;
	}, 0);
}

// Обновление счетчика корзины в Header
function updateCartCount() {
	const counter = document.querySelector(".header__cart-count");
	if (!counter) return;
	const count = getCartCount();
	counter.textContent = count;
	counter.hidden = count === 0;
	counter
		.closest("button")
		?.setAttribute("aria-label", `Открыть корзину, товаров: ${count}`);
}

// Создание разметки товарной позиции
function createCartItem(item) {
	const product = products.find((product) => product.id === item.productId);
	const subtotal = product.price * item.quantity;
	return `
        <li class="cart__item" data-product-id="${item.productId}">
            <picture class="cart__image">
                <source
                    srcset="./images/product-card/${product.image}.webp"
                    type="image/webp"
                />
                <img
                    src="./images/product-card/${product.image}.png"
                    width="440"
                    height="440"
                    alt=""
                />
            </picture>
            <div class="cart__info">
                <h3 class="cart__title">
                    ${product.title}
                </h3>
                <p class="cart__price">
                    ${formatPrice(product.price)} Р × ${item.quantity} шт.
                </p>
                <p class="cart__subtotal">
                    ${formatPrice(subtotal)} Р
                </p>
                <button
                    class="cart__remove"
                    type="button"
                    aria-label="Удалить ${product.title} из корзины"
                >
                    Удалить
                </button>
            </div>
        </li>
    `;
}

// Рендеринг содержимого корзины
function renderCart() {
	const container = document.querySelector(".cart");
	if (!container) return;

	// Пустое состояние корзины
	if (cartItems.length === 0) {
		container.innerHTML = `
            <p class="cart__empty">
                Ваша корзина пока пуста.
            </p>
        `;
		return;
	}

	// Рендеринг заполненной корзины
	container.innerHTML = `
        <ul class="cart__list">
            ${cartItems.map(createCartItem).join("")}
        </ul>
        <div class="cart__summary">
            <p class="cart__total">
                <span>Итого:</span>
                <strong>${formatPrice(getCartTotal())} Р</strong>
            </p>
            <p class="cart__count">
                Всего товаров: ${getCartCount()}
            </p>
        </div>
    `;
}

// Обновление интерфейса корзины
function updateCart() {
	updateCartCount();
	renderCart();
}

// Добавление товара в корзину
export function addToCart(productId, quantity = 1) {
	const product = products.find((product) => product.id === productId);
	if (!product || !product.inStock) return;
	if (!Number.isInteger(quantity) || quantity < 1) return;
	const existingItem = cartItems.find((item) => item.productId === productId);
	if (existingItem) {
		existingItem.quantity += quantity;
	} else {
		cartItems.push({
			productId,
			quantity,
		});
	}
	updateCart();
}

// Удаление товара из корзины
function removeFromCart(productId) {
	const index = cartItems.findIndex((item) => item.productId === productId);
	if (index === -1) return;
	cartItems.splice(index, 1);
	updateCart();
}

// Обработчик удаления товара
function handleRemoveClick(event) {
	const button = event.target.closest(".cart__remove");
	if (!button) return;
	const item = button.closest(".cart__item");
	if (!item) return;
	const modal = button.closest("dialog");
	removeFromCart(item.dataset.productId);

	// Восстановление фокуса после удаления элемента
	const nextFocus =
		modal?.querySelector(".cart__remove") ??
		modal?.querySelector(".modal__close");
	nextFocus?.focus();
}

// Инициализация корзины
export default function initCart() {
	const container = document.querySelector(".cart");
	if (!container) return;
	container.addEventListener("click", handleRemoveClick);
	updateCart();
}
