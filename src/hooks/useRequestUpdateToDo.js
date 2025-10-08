import { useState } from 'react';

export const useRequestUpdateToDo = (id, editText, refreshToDos) => {
	const [isUpdate, setIsUpdating] = useState(false);

	const requestUpdateToDo = () => {
		setIsUpdating(true);

		fetch(`http://localhost:3000/toDos/${id}`, {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify({
				todo: editText,
			}),
		})
			.then((rawResponse) => rawResponse.json())
			.then((response) => {
				console.log('ответ сервера:', response);
				refreshToDos();
			})
			.finally(() => setIsUpdating(false));
	};

	return {
		isUpdate,
		requestUpdateToDo,
	};
};
