import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { recipecontext } from "../context/RecipeContext";
import "./RecipeDetail.scss";

// simple function to make commo seperated strings into list
const formatList = (str) => {
  if (!str) return null;
  return str
    .split(",")
    .map((item) => item.trim()) // Remove whitespace
    .filter((item) => item) // Remove any empty strings
    .map((item, index) => <li key={index}>{item}</li>);
};

const RecipeDetail = () => {
  // to extract the id form the url
  const { id } = useParams();
  // extracting data form the context
  const { data } = useContext(recipecontext);

  // Find the specific recipe using the ID from the URL
  const recipe = data.find((r) => r.id === id);

  // Handle case where recipe isn't found (if recipe not found)
  if (!recipe) {
    return (
      <div className="recipe-detail-page not-found-page">
        <h1>Recipe Not Found</h1>
        <p>Sorry, we couldn't find that recipe.</p>
        <Link to="/recipes" className="back-link">
          &larr; Back to all recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="recipe-detail-page">
      <Link to="/recipes" className="back-link">
        &larr; Back to all recipes
      </Link>

      <div className="recipe-detail-content">
        <div className="detail-image">
          <img src={recipe.image} alt={recipe.title} />
        </div>

        <div className="detail-info">
          <span className="category-badge">{recipe.category}</span>
          <h1 className="detail-title">{recipe.title}</h1>

          <h3>Description</h3>
          <p className="detail-description">{recipe.description}</p>

          {/* Only show Ingredients if they exist */}
          {recipe.ingredients && (
            <>
              <h3>Ingredients</h3>
              <ul className="ingredient-list">
                {formatList(recipe.ingredients)}
              </ul>
            </>
          )}

          {/* Only show Instructions if they exist */}
          {recipe.instructions && (
            <>
              <h3>Instructions</h3>
              <ol className="instruction-list">
                {formatList(recipe.instructions)}
              </ol>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;