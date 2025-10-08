import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useRequestGetToDo } from './hooks';
import { Field } from './components/Field';
import { List } from './components/List';
import { Task } from './components/Task';
import { NotFound } from './components/NotFound';
import './App.css';

function App() {
	const [newTask, setNewTask] = useState('');
	const [refreshToDosFlag, setRefreshToDosFlag] = useState(false);
	const refreshToDos = () => setRefreshToDosFlag(!refreshToDosFlag);

	const { isLoading, toDos } = useRequestGetToDo(refreshToDosFlag);

	if (isLoading) {
		return <div className="loader"></div>;
	}

	return (
		<Routes>
			<Route
				path="/"
				element={
					<>
						<h1 className="app-title">TODO List</h1>
						<Field
							type="text"
							placeholder="Введите новое задание..."
							value={newTask}
							setValue={setNewTask}
							refreshToDos={refreshToDos}
						/>
						<List toDos={toDos} refreshToDos={refreshToDos} />
					</>
				}
			/>
			<Route
				path="/task/:id"
				element={
					<Task
						toDos={toDos}
						refreshToDos={refreshToDos}
						isLoading={isLoading}
					/>
				}
			/>
			<Route path="/404" element={<NotFound />} />
			<Route path="*" element={<Navigate to="/404" />} />
		</Routes>
	);
}

export default App;
