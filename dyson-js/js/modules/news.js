export default function initNews() {
	const newsSection = document.querySelector(".news");
	if (!newsSection) return;
	const container = newsSection.querySelector(".news__block");
	const showMoreButton = newsSection.querySelector(".news__show-button");
	const buttonText = showMoreButton?.querySelector(".news__show-text");
	if (!container || !showMoreButton || !buttonText) return;
	// Получаем дополнительные карточки
	const extraNews = container.querySelectorAll(".news-card[hidden]");
	// Начальное состояние секции
	let isExpanded = false;
	showMoreButton.addEventListener("click", () => {
		// Переключаем состояние
		isExpanded = !isExpanded;
		// Управляем видимостью дополнительных карточек
		extraNews.forEach((card) => {
			card.hidden = !isExpanded;
		});
		// Управляем третьей карточкой на мобильных устройствах
		container.classList.toggle("news__block--expanded", isExpanded);
		// Изменяем текст кнопки
		buttonText.textContent = isExpanded ? "Скрыть новости" : "Показать еще";
		// Обновляем состояние доступности
		showMoreButton.setAttribute("aria-expanded", isExpanded);
	});
}
