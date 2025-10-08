import { debounce } from '../utils/debounce';
import { useState, useRef, useEffect } from 'react';
import styles from './Search.module.css';

export const Search = ({ searchText, setSearchText, isSearching, setIsSearching }) => {
	const [inputValue, setInputValue] = useState(searchText);

	useEffect(() => {
		setInputValue(searchText);
	}, [searchText]);

	const debouncedSearch = useRef(
		debounce((value) => {
			setSearchText(value);
		}, 300),).current;

	const onChange = ({ target }) => {
		const value = target.value;
		setInputValue(value);
		debouncedSearch(value);
	};

	const handleSearchingClick = () => {
		if (isSearching) {
			setInputValue('');
			setSearchText('');
			setIsSearching(false);
		} else {
			if (searchText.trim()) {
				setIsSearching(true);
			}
		}
	};

	return (
		<div className={styles.searchContainer}>
			<input
				className={styles.input}
				type="text"
				placeholder="Введите текст задачи..."
				value={inputValue}
				onChange={onChange}
			/>

			<button className={styles.button} onClick={handleSearchingClick}>
				{isSearching ? 'Отменить поиск' : 'Поиск задач'}
			</button>
		</div>
	);
};
