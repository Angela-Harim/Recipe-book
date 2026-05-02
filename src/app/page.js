"use client";

import { useState, useMemo } from 'react';
import recipesData from '@/data/recipes.json';
import styles from './page.module.css';
import RecipeList from '@/components/RecipeList/RecipeList';
import SearchBar from '@/components/SearchBar/SearchBar';

export default function RecipePage() {
  const [orderedRecipes, setOrderedRecipes] = useState(recipesData);
  const [searchTerm, setSearchTerm] = useState("");

  const handleToggleOrder = () => {
    setOrderedRecipes((prev) => [...prev].reverse());
  };

  const displayedRecipes = useMemo(() => {
    if (!searchTerm.trim()) return orderedRecipes;
    
    return orderedRecipes.filter((recipe) =>
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [orderedRecipes, searchTerm]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerRow}>
          <h1 className={styles.title}>Recipe Book</h1>
          <button 
            className={styles.toggle} 
            onClick={handleToggleOrder}
          >
            Reverse order
          </button>
          
          <SearchBar onSearch={setSearchTerm} />
        </div>
      </header>

      <main className={styles.main}>
        {displayedRecipes.length > 0 ? (
          <RecipeList recipes={displayedRecipes} />
        ) : (
          <p style={{ textAlign: 'center', marginTop: '2rem' }}>
            Aucune recette ne correspond à "{searchTerm}"
          </p>
        )}
      </main>
    </div>
  );
}