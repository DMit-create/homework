export default function initReviews() {
	const reviewsSection = document.querySelector(".reviews");
	if (!reviewsSection) return;

	// Раскрытие и скрытие фотографий
	const photoButtons = reviewsSection.querySelectorAll(".review__show-photos");
	photoButtons.forEach((button) => {
		const wrapper = button.closest(".review__photos-wrapper");
		const extraPhotos = wrapper.querySelectorAll(".review__photo[hidden]");
		let isExpanded = false;
		button.addEventListener("click", () => {
			isExpanded = !isExpanded;
			extraPhotos.forEach((photo) => {
				photo.hidden = !isExpanded;
			});
			button.textContent = isExpanded ? "Скрыть" : "Смотреть все фото";
			button.setAttribute("aria-expanded", isExpanded);
		});
	});

	// Раскрытие и скрытие отзывов
	const showMoreButton = reviewsSection.querySelector(".reviews__show-button");
	if (!showMoreButton) return;
	const buttonText = showMoreButton.querySelector(".reviews__show-text");
	const extraReviews = reviewsSection.querySelectorAll(
		".reviews__item[hidden]",
	);
	let isExpanded = false;
	showMoreButton.addEventListener("click", () => {
		isExpanded = !isExpanded;
		extraReviews.forEach((review) => {
			review.hidden = !isExpanded;
		});
		buttonText.textContent = isExpanded ? "Скрыть отзывы" : "Показать еще";
		showMoreButton.setAttribute("aria-expanded", isExpanded);
	});
}
