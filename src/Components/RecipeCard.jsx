import React, { useState, useContext } from 'react';
import './RecipeCard.scss';
import { useNavigate } from 'react-router-dom';
import { recipecontext } from '../context/RecipeContext'; // Import your context

const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();
  
  // --- CONTEXT ---
  // Get favourites and the toggle function from context
  const { favourites, toggleFavourite } = useContext(recipecontext);

  // --- NEW STATE ---
  // Local state to manage the 3-dot options menu
  const [showOptions, setShowOptions] = useState(false);

  // --- DERIVED STATE ---
  // Check if this card is in the global favourites list
  const isLiked = favourites.some((f) => f.id === recipe.id);

  const OpenDetailPage = () => {
    navigate(`/recipes/details/${recipe.id}`);
  };

  // --- UPDATED HANDLERS ---
  const handleLike = (e) => {
    e.stopPropagation(); // Prevents card navigation
    toggleFavourite(recipe); // Call the context function
  };

  const handleMoreOptions = (e) => {
    e.stopPropagation(); // Prevents card navigation
    setShowOptions(!showOptions); // Toggle the local options menu
  };

  const handleShare = (e) => {
    e.stopPropagation(); // Stop click from bubbling
    console.log("Sharing recipe:", recipe.title);
    // Add your share logic here (e.g., navigator.share)
    setShowOptions(false); // Close menu after action
  };
  const handleSave = (e) => {
    e.stopPropagation(); // Stop click from bubbling
    console.log("Sharing recipe:", recipe.title);
    // Add your share logic here (e.g., navigator.share)
    setShowOptions(false); // Close menu after action
  };

  return (
    <div onClick={OpenDetailPage} className="recipe-card">
      <div className="card-image">
        <button
          className={`like-button ${isLiked ? 'liked' : ''}`} // 'liked' class is now from context
          onClick={handleLike}
          aria-label="Like this recipe"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>

        <img
          src={recipe.image}
          alt={recipe.title}
          onError={(e) => {
            e.currentTarget.src =
              'https://placehold.co/400x300/2d2d2d/ffffff?text=No+Image';
          }}
        />
      </div>

      <div className="card-content">
        {/* --- MORE OPTIONS BUTTON --- */}
        <button
          className={`more-options-button ${showOptions ? 'active' : ''}`} // Add 'active' class
          onClick={handleMoreOptions}
          aria-label="More options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
          </svg>
        </button>

        {/* --- NEW: OPTIONS MENU --- */}
        {showOptions && (
          <div className="options-menu" onClick={(e) => e.stopPropagation()}>
            <button onClick={handleSave}>Save</button>
            <button onClick={handleShare}>Share</button>
            <button onClick={handleMoreOptions}>Close</button>
            {/* You can add more buttons here */}
          </div>
        )}

        <span className="category-badge">{recipe.category}</span>
        <h2 className="card-title">{recipe.title}</h2>
        <p className="card-description">{recipe.description}</p>
      </div>
    </div>
  );
};

export default RecipeCard;