// Получение всех задач для LocalStorage
export const getTodosFromLocalStorage = () => {
	// Достаем элементы из LocalStorage JSON с ключом todos и парсим в объект
	return JSON.parse(localStorage.getItem("todos"));
};

// Сохранение todos в хранилище LocalStorage
export const setTodosFromLocalStorage = (todos) => {
	// По ключу "todos" сохраняем задачи из из массива todos
	localStorage.setItem("todos", JSON.stringify(todos));
};
