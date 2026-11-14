import { todoKeys, errTodoNotFound } from "./constants.js";

// Функция поиска максимального id. Math.max ищет максимальное число
const getNewTodoId = (todos) =>
	todos.reduce((maxId, todo) => Math.max(maxId, todo[todoKeys.id]), 0) + 1;

// Добавление задачи в пустой массив todos через функцию createTodo()
export const createTodo = (todos, text) => {
	const newTodo = {
		[todoKeys.id]: getNewTodoId(todos),
		[todoKeys.text]: text,
		[todoKeys.is_completed]: false,
	};
	todos.push(newTodo);
	return newTodo;
};

// Выполнение задачи (is_completed)
export const completeTodoById = (todos, todoId) => {
	// Находим задачу
	const todo = todos.find((todo) => todo[todoKeys.id] === todoId);

	// Обработка ошибки в поиске
	if (!todo) {
		console.error(errTodoNotFound(todoId));
		return null;
	}

	// Меняем true / false и наоборот через !
	todo[todoKeys.is_completed] = !todo[todoKeys.is_completed];
	return todo;
};

// Удаление задач
export const deleteTodoById = (todos, todoId) => {
	// Находим задачу
	const todoIndex = todos.findIndex((todo) => todo[todoKeys.id] === todoId);

	// Обработка ошибки, так как findIndex вернет -1, если ничего не найдет
	if (todoIndex === -1) {
		console.error(errTodoNotFound(todoId));
		return todos;
	}

	todos.splice(todoIndex, 1);
	return todos;
};
