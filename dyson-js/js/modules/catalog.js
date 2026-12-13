import products from "../data/products.js";
import { addToCart } from "./cart.js";

// Хранилище выбранного количества товаров
const quantities = {};

// Отслеживание мобильной сетки
const mobileMedia = window.matchMedia("(max-width: 750px)");

// Текущая страница
let currentPage = 1;

// Отсортированный массив товаров
let sortedProducts = [...products];

// Форматирование стоимости из числа в строку
function formatPrice(price) {
	return price.toLocaleString("ru-RU");
}

// Расчет скидки
function calculateDiscount(price, oldPrice) {
	return Math.round((1 - price / oldPrice) * 100);
}

function createProductCard(product) {
	const discount = calculateDiscount(product.price, product.oldPrice);
	const quantity = quantities[product.id] ?? 1;
	return `
        <article class="product-card" data-product-id="${product.id}">
            <div class="product-card__image-box">
                <picture class="product-card__image">
                    <source
                        srcset="./images/product-card/${product.image}.webp"
                        type="image/webp"
                    />
                    <img
                        src="./images/product-card/${product.image}.png"
                        width="440"
                        height="440"
                        loading="lazy"
                        alt="${product.title}"
                    />
                </picture>
            </div>
            <h3 class="product-card__title">
                ${product.title}
            </h3>
            <div class="product-card__wrapper">
                <div class="product-card__meta">
                    <span class="product-card__availability ${product.inStock ? "" : "product-card__availability--out-of-stock"}">
                        ${product.inStock ? "В наличии" : "Нет в наличии"}
                    </span>
                    <span class="product-card__discount">
                        -${discount}%
                    </span>
                </div>
                <div class="product-card__prices">
                    <data class="product-card__price" value="${product.price}">
                        ${formatPrice(product.price)}Р
                    </data>
                    <s class="product-card__old-price">
                        ${formatPrice(product.oldPrice)} Р
                    </s>
                </div>
            </div>
            <div class="product-card__actions">
                <div class="product-card__quantity button">
                    <button
                        class="product-card__quantity-minus"
                        type="button"
                        aria-label="Уменьшить количество"
                        ${quantity === 1 || !product.inStock ? "disabled" : ""}
                    >
                        <svg width="20" height="2" aria-hidden="true">
                            <use href="./icons/quantity-button-sprite.svg#minus"></use>
                        </svg>
                    </button>
                    <span class="product-card__quantity-value">${quantity}</span>
                    <button
                        class="product-card__quantity-plus"
                        type="button"
                        aria-label="Увеличить количество"
                        ${product.inStock ? "" : "disabled"}
                    >
                        <svg width="20" height="20" aria-hidden="true">
                            <use href="./icons/quantity-button-sprite.svg#plus"></use>
                        </svg>
                    </button>
                </div>
                <button
                 class="product-card__add button" 
                 type="button" 
                 ${product.inStock ? "" : "disabled"}
                >
                    В корзину
                </button>
            </div>
        </article>
    `;
}

// Рендер массива товаров
function renderProducts(items) {
	const container = document.querySelector(".special-offers__products");
	container.innerHTML = items.map(createProductCard).join("");
}

// Количество товаров на странице
function getProductsPerPage() {
	return mobileMedia.matches ? 4 : 6;
}

// Общее количество страниц
function getTotalPages() {
	return Math.ceil(sortedProducts.length / getProductsPerPage());
}

// Рендеринг текущей страницы каталога
function renderCurrentPage() {
	const totalPages = getTotalPages();

	// Защита от выхода за пределы страниц
	currentPage = Math.min(currentPage, Math.max(1, totalPages));

	const perPage = getProductsPerPage();

	// Определение начального индекса
	const start = (currentPage - 1) * perPage;

	// Получение товаров текущей страницы
	const items = sortedProducts.slice(start, start + perPage);

	// Рендеринг карточек
	renderProducts(items);

	// Получение элементов пагинации
	const prevButton = document.querySelector(
		".special-offers__slider-button--prev",
	);
	const nextButton = document.querySelector(
		".special-offers__slider-button--next",
	);
	const counter = document.querySelector(".special-offers__slider-counter");

	// Обновление счетчика страниц
	counter.textContent =
		totalPages === 0 ? "0 из 0" : `${currentPage} из ${totalPages}`;

	// Управление состоянием кнопок
	prevButton.disabled = currentPage <= 1;
	nextButton.disabled = currentPage >= totalPages;
}

// Сортировка товаров
export function sortProducts(sortBy) {
	// Копия исходного массива
	sortedProducts = [...products];

	// Сортировка
	switch (sortBy) {
		case "popular":
			sortedProducts.sort((a, b) => b.popularity - a.popularity);
			break;
		case "price-asc":
			sortedProducts.sort((a, b) => a.price - b.price);
			break;
		case "price-desc":
			sortedProducts.sort((a, b) => b.price - a.price);
			break;
		case "newest":
			sortedProducts.sort((a, b) => new Date(b.date) - new Date(a.date));
			break;
		case "rating":
			sortedProducts.sort((a, b) => b.rating - a.rating);
			break;
	}

	// Возврат на первую страницу
	currentPage = 1;

	// Рендеринг текущей страницы
	renderCurrentPage();
}

function handleQuantityClick(event) {
	// Определение кнопки на которую кликнули
	const button = event.target.closest(
		".product-card__quantity-minus, .product-card__quantity-plus",
	);

	// Отсечение не нужных кликов
	if (!button || button.disabled) return;

	// Поиск ближайшего родителя
	const card = button.closest(".product-card");

	// Получение элемента внутри конкретной карточки
	const quantityValue = card.querySelector(".product-card__quantity-value");
	const minusButton = card.querySelector(".product-card__quantity-minus");

	// Получение текущего количества
	let quantity = Number(quantityValue.textContent);

	// Изменение количества
	if (button.classList.contains("product-card__quantity-plus")) {
		quantity++;
	} else {
		quantity = Math.max(1, quantity - 1);
	}

	// Сохранение количества по ID товара
	quantities[card.dataset.productId] = quantity;

	// Обновление интерфейса
	quantityValue.textContent = quantity;
	minusButton.disabled = quantity === 1;
}

// Обработка добавления товара в корзину
function handleAddToCartClick(event) {
	// Определение кнопки
	const button = event.target.closest(".product-card__add");
	if (!button || button.disabled) return;

	// Получение карточки товара
	const card = button.closest(".product-card");
	if (!card) return;

	// Получение ID товара
	const productId = card.dataset.productId;

	// Получение выбранного количества
	const quantity = window.matchMedia("(max-width: 1020px)").matches
		? 1
		: (quantities[productId] ?? 1);

	// Добавление товара в корзину
	addToCart(productId, quantity);
}

// Инициализация пагинации
function initPagination() {
	const prevButton = document.querySelector(
		".special-offers__slider-button--prev",
	);

	const nextButton = document.querySelector(
		".special-offers__slider-button--next",
	);

	// Переход на предыдущую страницу
	prevButton.addEventListener("click", () => {
		if (currentPage <= 1) return;
		currentPage--;
		renderCurrentPage();
	});

	// Переход на следующую страницу
	nextButton.addEventListener("click", () => {
		if (currentPage >= getTotalPages()) return;
		currentPage++;
		renderCurrentPage();
	});

	// Обновление каталога при смене breakpoint
	mobileMedia.addEventListener("change", renderCurrentPage);
}

// Инициализация каталога
export default function initCatalog() {
	// Инициализация пагинации
	initPagination();

	// Начальная сортировка
	sortProducts("popular");
	const count = document.querySelector(".special-offers__count");

	// Счетчик в в заголовке секции "Спецпредложения"
	count.textContent = products.length;

	// Получение родительского контейнера
	const container = document.querySelector(".special-offers__products");

	// Событие клик на контейнере
	container.addEventListener("click", handleQuantityClick);

	// Добавление товара в корзину
	container.addEventListener("click", handleAddToCartClick);
}
