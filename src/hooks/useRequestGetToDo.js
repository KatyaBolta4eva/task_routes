import { useState, useEffect } from 'react';

export const useRequestGetToDo = (refreshToDosFlag) => {
	const [isLoading, setIsLoading] = useState(false);
	const [toDos, setToDos] = useState([]);

	useEffect(() => {
		setIsLoading(true);
		fetch(' http://localhost:3000/toDos')
			.then((loadedData) => loadedData.json())
			.then((loadedToDos) => {
				setToDos(loadedToDos);
			})
			.finally(() => setIsLoading(false));
	}, [refreshToDosFlag]);

	return {
		isLoading,
		toDos,
	};
};
