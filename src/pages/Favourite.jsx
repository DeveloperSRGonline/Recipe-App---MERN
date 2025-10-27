// ./pages/Favourite.js
import React, { useContext } from "react";
import { recipecontext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard"; // Assuming this is your card component
import "./Recipes.scss"; // Re-using the recipes page styling

const Favourite = () => {
  // Get the list of favourites from the context
  const { favourites } = useContext(recipecontext);

  return (
    <div className="recipes-page">
      <h1>My Favourites</h1>

      {favourites.length > 0 ? (
        <div className="recipe-list">
          {favourites.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="no-recipes">
          <p>You haven't liked any recipes yet!</p>
        </div>
      )}
    </div>
  );
};

export default Favourite;