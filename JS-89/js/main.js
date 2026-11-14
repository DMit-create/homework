import { getTodosFromLocalStorage } from "./storage.js";
import { renderTodos, initTodoHandlers } from "./dom.js";

// Распарсенный массив из LocalStorage или Пустой массив
// Условие: Если получили null из LocalStorage, то пустой массив
const todos = getTodosFromLocalStorage() || [];

// Вызываем рендер todos при загрузке страницы через event
// Метод DOMContentLoaded ждет пока загрузится DOM
document.addEventListener("DOMContentLoaded", () => {
	renderTodos(todos);
	initTodoHandlers(todos);
});
