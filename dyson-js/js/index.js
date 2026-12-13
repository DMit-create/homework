import HeaderFixed from "./modules/header.js";
import BurgerMenu from "./modules/burger.js";
import initCatalog, { sortProducts } from "./modules/catalog.js";
import initDropdown from "./modules/dropdown.js";
import initTags from "./modules/tags.js";
import initModal from "./modules/modal.js";
import initCart from "./modules/cart.js";
import initReviews from "./modules/reviews.js";
import initNews from "./modules/news.js";
import initForms from "./modules/forms.js";

try {
	const headerFixed = new HeaderFixed({
		HEADER: "header",
		HEADER_FIXED: "header--fixed",
	});

	new BurgerMenu(
		{
			BURGER: "burger",
			MAIN: "main",
			BURGER_OPEN: "burger--open",
			HEADER_MENU: "header__menu",
			HEADER_MENU_OPEN: "header__menu--open",
			HEADER_MENU_ANIMATED: "header__menu--animated",
			LABEL: {
				OPEN: "Открыть меню",
				CLOSE: "Закрыть меню",
			},
			PAGE_BODY: "page__body",
			PAGE_BODY_NO_SCROLL: "page__body--no-scroll",
			MENU_LINK: "menu__link",
			BREAKPOINT: 992,
		},
		headerFixed,
	);
} catch (error) {
	console.error(error);
}

try {
	initCatalog();
} catch (error) {
	console.error(error);
}

try {
	const dropdown = document.querySelector(".dropdown");
	initDropdown(dropdown, sortProducts);
	const filters = document.querySelector(".special-offers__filters");
	initTags(filters);
} catch (error) {
	console.error(error);
}

try {
	initModal();
} catch (error) {
	console.error(error);
}

try {
	initCart();
} catch (error) {
	console.error(error);
}

try {
	initReviews();
	initNews();
	initForms();
} catch (error) {
	console.error(error);
}
