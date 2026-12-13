export default function initDropdown(dropdown, onChange) {
	const button = dropdown.querySelector(".dropdown__button");
	const value = dropdown.querySelector(".dropdown__value");
	const list = dropdown.querySelector(".dropdown__list");
	const options = dropdown.querySelectorAll(".dropdown__option");
	// Открытие списка
	function openDropdown() {
		list.hidden = false;
		button.setAttribute("aria-expanded", "true");
	}
	// Закрытие списка
	function closeDropdown() {
		list.hidden = true;
		button.setAttribute("aria-expanded", "false");
	}
	// Переключение состояния списка
	button.addEventListener("click", () => {
		if (list.hidden) {
			openDropdown();
		} else {
			closeDropdown();
		}
	});
	// Выбор пункта списка
	list.addEventListener("click", (event) => {
		const option = event.target.closest(".dropdown__option");
		if (!option) return;
		// Сброс предыдущего выбранного пункта
		options.forEach((item) => {
			item.setAttribute("aria-pressed", "false");
		});
		// Установка нового выбранного пункта
		option.setAttribute("aria-pressed", "true");
		// Обновление текста основной кнопки
		value.textContent = option.textContent.trim();
		// Получение ключа сортировки
		const selectedValue = option.dataset.value;
		closeDropdown();
		button.focus();
		// Передача выбранного значения
		onChange(selectedValue);
	});
	// Закрытие при клике за пределами Dropdown
	document.addEventListener("click", (event) => {
		if (!dropdown.contains(event.target)) {
			closeDropdown();
		}
	});
	// Закрытие при нажатии Escape
	dropdown.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && !list.hidden) {
			closeDropdown();
			button.focus();
		}
	});
	// Закрытие при уходе клавиатурного фокуса
	document.addEventListener("focusin", (event) => {
		if (!dropdown.contains(event.target)) {
			closeDropdown();
		}
	});
}
