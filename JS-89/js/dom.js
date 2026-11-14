import { todoKeys } from "./constants.js";
import { createTodo, completeTodoById, deleteTodoById } from "./service.js";
import { setTodosFromLocalStorage } from "./storage.js";

// При помощи метода querySelector получаем элементы .form, .input и .todos
const form = document.querySelector(".form");
const input = document.querySelector(".input");
const todosList = document.querySelector(".todos");

// Создаем функцию createTodoElement(), которая будет создавать todo в виде разметки
function createTodoElement(todo) {
	// Создание нового элемента li через createElement()
	const li = document.createElement("li");

	// Добавление CSS-класса через classList.add()
	li.classList.add("todo");

	// Добавляем атрибут data-id элементу li
	li.dataset.id = todo[todoKeys.id];

	// Создание HTML-разметки через innerHTML
	li.innerHTML = `
		<div class="todo-text">${todo[todoKeys.text]}</div>
		<div class="todo-actions">
			<button class="button-complete button">&#10004;</button>
			<button class="button-delete button">&#10006;</button>
		</div>
	`;

	return li;
}

// Достаем todos из LocalStorage и отрисовываем на экран
export const renderTodos = (todos) => {
	todosList.innerHTML = ""; // Предварительная очистка контейнера

	// Проходимся по массиву, создаем для каждой задачи свой элемент
	todos.forEach((todo) => {
		const todoElement = createTodoElement(todo);

		// Проверка выполненных задач
		if (todo[todoKeys.is_completed]) {
			todoElement.classList.add("completed");
		}

		todosList.prepend(todoElement);
	});
};

// Создаем функцию handleCreateTodo(todos, text), которая будет вызывать createTodo и createTodoElement
function handleCreateTodo(todos, text) {
	// Помещаем объекты в общий массив
	const todo = createTodo(todos, text);
	const todoElement = createTodoElement(todo);

	setTodosFromLocalStorage(todos); // Сохраняем массив в localStorage

	// Добавление готового элемента в список через prepend()
	todosList.prepend(todoElement);
}

export const initTodoHandlers = (todos) => {
	// Отмена стандартного поведения формы (отправка без перезагрузки страницы)
	form.addEventListener("submit", (event) => {
		event.preventDefault(); // Сброс стандартного поведения формы

		// Создаем переменную textLine для удаления пробелов с строки
		// input.value - достаем текст из инпута
		const textLine = input.value.trim(); // .trim() - убирает пробелы

		// Условие. Если инпут - пустая строка, то обрываем функцию
		if (textLine === "") {
			return;
		}

		handleCreateTodo(todos, textLine); // Вызываем handleCreateTodo
		input.value = ""; // Очистка инпута, после отправки формы
	});

	// Определение текущей задачи по клику на todosList
	// Вешаем слушатель событий на ul (todo)
	todosList.addEventListener("click", (event) => {
		// Определяем ближайший нажатый элемент через closest
		const todo = event.target.closest(".todo");

		if (!todo) return; // Обрываем, если клик вне поля задачи

		const todoId = Number(todo.dataset.id);

		// Выполнение задачи
		// Проверка нажатия на кнопку внутри todo элемента через matches()
		if (event.target.matches(".button-complete")) {
			completeTodoById(todos, todoId);
			setTodosFromLocalStorage(todos); // Сохраняем массив в localStorage
			todo.classList.toggle("completed");
		}

		// Удаление задачи
		if (event.target.matches(".button-delete")) {
			deleteTodoById(todos, todoId); // Проверка нажатия
			setTodosFromLocalStorage(todos); // Сохраняем массив в localStorage
			todo.remove(); // Удаление задачи
		}
	});
};
