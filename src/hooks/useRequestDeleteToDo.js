import { useState } from 'react';

export const useRequestDeleteToDo = (id, refreshToDos) => {
	const [isDelete, setIsDeleting] = useState(false);

	const requestDeleteToDo = () => {
		setIsDeleting(true);

		fetch(`http://localhost:3000/toDos/${id}`, {
			method: 'DELETE',
		})
			.then((rawResponse) => rawResponse.json())
			.then((response) => {
				console.log('ответ сервера:', response);
				refreshToDos();
			})
			.finally(() => setIsDeleting(false));
	};

	return {
		isDelete,
		requestDeleteToDo,
	};
};
