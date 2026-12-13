export default function initTags(filters) {
	if (!filters) return;
	//  Поиск кнопки "Показать еще"
	const showMoreButton = filters.querySelector(".special-offers__show-more");
	if (!showMoreButton) return;
	// Переключение класса
	showMoreButton.addEventListener("click", () => {
		// toggle добавляет, удаляет класс и возвращает boolean
		const isExpanded = filters.classList.toggle(
			"special-offers__filters--expanded",
		);
		// Обновление ARIA атрибута
		showMoreButton.setAttribute("aria-expanded", String(isExpanded));
		// Изменение текста кнопки
		showMoreButton.textContent = isExpanded ? "Скрыть" : "Показать еще";
	});
}
