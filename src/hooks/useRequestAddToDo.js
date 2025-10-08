import { useState } from 'react';

export const useRequestAddToDo = (newTask, setNewTask, refreshToDos) => {
	const [isCreating, setIsCreating] = useState(false);

	const requestAddToDo = () => {
		if (!newTask.trim()) return;

		setIsCreating(true);

		fetch('http://localhost:3000/toDos', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify({
				todo: newTask,
			}),
		})
			.then((rawResponse) => rawResponse.json())
			.then((response) => {
				console.log('ответ сервера:', response);
				refreshToDos();
				setNewTask('');
			})
			.finally(() => setIsCreating(false));
	};

	return {
		isCreating,
		requestAddToDo,
	};
};
