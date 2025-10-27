import React from 'react';

const SingleRecipe = ({ recipe }) => {
  return (
    <div className="recipe-card">
      <div className="recipe-image-container">
        <img src={recipe.image} alt={recipe.title} />
      </div>
      <h4 className="recipe-title">{recipe.title}</h4>
      <div className="recipe-meta">
        <span className="recipe-rating">
          ⭐ {recipe.rating} ({recipe.reviews})
        </span>
        <span className="recipe-author">by {recipe.author}</span>
      </div>
    </div>
  );
};

export default SingleRecipe;