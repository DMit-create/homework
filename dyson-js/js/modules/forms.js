export default function initForms() {
	const forms = document.querySelectorAll(".contact__form");
	const toast = document.querySelector(".toast");
	if (!toast) return;
	let toastTimer;
	forms.forEach((form) => {
		form.addEventListener("submit", (event) => {
			event.preventDefault();
			// Отмена предыдущего таймера
			clearTimeout(toastTimer);
			// Вывод уведомления
			toast.textContent = form.dataset.successMessage;
			// Очистка полей формы
			form.reset();
			// Скрытие уведомления через 4 секунды
			toastTimer = setTimeout(() => {
				toast.textContent = "";
			}, 4000);
		});
	});
}
