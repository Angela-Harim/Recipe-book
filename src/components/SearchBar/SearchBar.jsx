import React from "react";
import styles from './SearchBar.module.css';

const SearchBar = ({ onSearch }) => {
    const handleChange = (event) => {
        onSearch(event.target.value);
    };

    return (
        <div className={styles.searchContainer}>
            <input
                type="text"
                placeholder="Rechercher une recette..."
                className={styles.searchInput}
                onChange={handleChange}
            />
        </div>
    )
};

export default SearchBar