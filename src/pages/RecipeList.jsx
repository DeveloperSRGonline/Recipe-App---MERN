// src/components/RecipeList.jsx

import React from 'react';
import RecipeCard from './RecipeCard';

// Dummy data for practice
const dummyRecipes = [
  { id: 1, title: "Spicy Tomato Pasta", category: "Main Dish", description: "A quick and fiery pasta dish with cherry tomatoes and chili flakes.", image: "/images/pasta.jpg" },
  { id: 2, title: "Overnight Oats", category: "Snack", description: "Healthy, prepped-ahead breakfast with berries and almond milk.", image: "/images/oats.jpg" },
  { id: 3, title: "Chocolate Lava Cake", category: "Dessert", description: "Rich, decadent chocolate cake with a molten center.", image: "/images/cake.jpg" },
];

const RecipeList = () => {
  return (
    <div className="recipe-list">
      {dummyRecipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
};

export default RecipeList;