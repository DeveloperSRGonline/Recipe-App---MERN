import { useContext, useState } from 'react'; // 1. Import useState
import './Recipes.scss';
import { recipecontext } from '../context/RecipeContext';
import { Link } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import RecipeFilter from '../components/RecipeFilter'; // 2. Import new component

const Recipes = () => {
  const { data } = useContext(recipecontext);

  // 3. Add state for filters
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  // 4. Filter the recipes
  const filteredRecipes = data.filter((recipe) => {
    // Check if recipe and ingredients exist before calling toLowerCase
    const title = recipe.title || '';
    const ingredients = recipe.ingredients || '';
    const searchLower = searchTerm.toLowerCase();

    const matchesSearch =
      title.toLowerCase().includes(searchLower) ||
      ingredients.toLowerCase().includes(searchLower);

    const matchesCategory =
      category === 'All' || recipe.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="recipes-page">
      {/* Title is now smaller (see SCSS) */}
      <h1>All Recipes</h1>

      {/* 5. Add the filter component */}
      <RecipeFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        category={category}
        setCategory={setCategory}
      />

      {/* 6. Check filtered list length and render */}
      {filteredRecipes.length > 0 ? (
        <div className="recipe-list">
          {/* 7. Map over filteredRecipes and use recipe.id for the key */}
          {filteredRecipes.map((recipe) => (
            <RecipeCard recipe={recipe} key={recipe.id} />
          ))}
        </div>
      ) : (
        // 8. Show a message if no recipes match the filter
        <div className="no-recipes">
          <p>No recipes found matching your criteria.</p>
          <Link to="/create" className="create-link-btn">
            Add a New Recipe
          </Link>
        </div>
      )}
    </div>
  );
};

export default Recipes;