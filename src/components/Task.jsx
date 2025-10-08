import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { useRequestDeleteToDo, useRequestUpdateToDo } from '../hooks';
import { useState, useEffect } from 'react';
import styles from './Task.module.css';
import { NotFoundTask } from './NotFoundTask';

export const Task = ({ toDos, refreshToDos, isLoading }) => {
	const { id } = useParams();
	const navigate = useNavigate();
	const taskId = Number(id);

	if (isLoading) {
		return <div className="loader"></div>;
	}
	const task = toDos.find((todo) => todo.id === taskId);

	const [isEditing, setIsEditing] = useState(false);
	const [editText, setEditText] = useState(task ? task.todo : '');

	if (!task) {
		return <NotFoundTask />;
	}

	const { isUpdate, requestUpdateToDo } = useRequestUpdateToDo(
		taskId,
		editText,
		refreshToDos,
	);
	const { isDelete, requestDeleteToDo } = useRequestDeleteToDo(taskId, refreshToDos);

	const handleEditClick = () => {
		setIsEditing(true);
		setEditText(task.todo);
	};

	const handleSaveClick = () => {
		requestUpdateToDo();
		setIsEditing(false);
	};

	const handleCancelClick = () => {
		setIsEditing(false);
	};

	const handleBackClick = () => {
		navigate('/');
	};

	const handleDeleteClick = () => {
		requestDeleteToDo();
		navigate('/');
	};

	return (
		<>
			<button className={styles.button} onClick={handleBackClick}>
				Назад к списку задач
			</button>

			{isEditing ? (
				<div className={styles.editContainer}>
					<input
						className={styles.editInput}
						value={editText}
						onChange={({ target }) => setEditText(target.value)}
					/>
					<button
						className={styles.button}
						disabled={isUpdate}
						onClick={handleSaveClick}
					>
						Сохранить
					</button>
					<button
						className={styles.button}
						disabled={isUpdate}
						onClick={handleCancelClick}
					>
						Отмена
					</button>
				</div>
			) : (
				<div className={styles.taskContainer}>
					<div>{task?.todo}</div>
					<button className={styles.button} onClick={handleEditClick}>
						Редактировать
					</button>
					<button
						className={styles.button}
						disabled={isDelete}
						onClick={handleDeleteClick}
					>
						Удалить задание
					</button>
				</div>
			)}
		</>
	);
};
