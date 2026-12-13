export default function initModal() {
	let backdropTarget = null;
	// Определение начала нажатия на область затемнения
	document.addEventListener("pointerdown", (event) => {
		backdropTarget = event.target.matches("dialog[data-modal-window]")
			? event.target
			: null;
	});
	document.addEventListener("click", (event) => {
		// Открытие модального окна
		const openButton = event.target.closest("[data-modal-button]");
		if (openButton) {
			const modalName = openButton.dataset.modalButton;
			const modal = document.querySelector(
				`dialog[data-modal-window="${CSS.escape(modalName)}"]`,
			);
			if (!modal || modal.open) return;
			event.preventDefault();
			modal.showModal();
			return;
		}
		// Закрытие по управляющей кнопке
		const closeButton = event.target.closest("[data-modal-close]");
		if (closeButton) {
			const modal = closeButton.closest("dialog[data-modal-window]");
			if (modal?.open) {
				modal.close();
			}
			return;
		}
		// Закрытие по области затемнения
		if (event.target === backdropTarget && backdropTarget?.open) {
			backdropTarget.close();
		}
	});
}
