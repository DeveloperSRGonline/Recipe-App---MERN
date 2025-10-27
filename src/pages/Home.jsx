import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { recipecontext } from "../context/RecipeContext";
import "./Home.scss";
import Footer from "./Footer";

// --- SVGs for Bento Box Icons ---
const ArrowIcon = () => (
  <svg
    className="bento-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
      clipRule="evenodd"
    />
  </svg>
);
const PlusIcon = () => (
  <svg
    className="bento-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
  </svg>
);
const SearchIcon = () => (
  <svg
    className="bento-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
      clipRule="evenodd"
    />
  </svg>
);
// --- End SVGs ---

// Helper function to get the correct image URL
const getImageUrl = (image) => {
  if (image && image[0] && typeof image[0] === "object") {
    return URL.createObjectURL(image[0]);
  }
  if (typeof image === "string" && image.startsWith("http")) {
    return image;
  }
  return "https://placehold.co/600x400/2d2d2d/ffffff?text=No+Image";
};

const Home = () => {
  const { data } = useContext(recipecontext);
  const featuredRecipe = data[0];

  // --- Bento Box Data ---
  // We use an array to easily add the staggered animation index
  const bentoItems = [
    {
      to: "/recipes",
      className: "bento-item welcome-box",
      children: (
        <>
          <div className="bento-text">
            <h2>
              Find your next
              <br />
              <span className="accent-text">favorite meal.</span>
            </h2>
            <p>Browse all our recipes.</p>
          </div>
          <ArrowIcon />
        </>
      ),
    },
    {
      to: featuredRecipe ? `/recipes/details/${featuredRecipe.id}` : "/recipes",
      className: "bento-item featured-recipe",
      style: featuredRecipe
        ? {
            backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%), url(${getImageUrl(
              featuredRecipe.image
            )})`,
          }
        : {},
      children: featuredRecipe ? (
        <>
          <div className="bento-text">
            <span>Recipe of the Day</span>
            <h3>{featuredRecipe.title}</h3>
          </div>
          <ArrowIcon />
        </>
      ) : (
        <div className="bento-text">
          <h3>No Featured Recipe</h3>
          <p>Add a recipe to see it here!</p>
        </div>
      ),
    },
    {
      to: "/create",
      className: "bento-item create-box",
      children: (
        <>
          <div className="bento-text">
            <h3>
              Add Your Own
              <br />
              Recipe
            </h3>
            <p>Share your creations.</p>
          </div>
          <PlusIcon className="plus-icon" />
        </>
      ),
    },
    {
      to: "/recipes",
      className: "bento-item all-recipes-box",
      children: (
        <>
          <div className="bento-text">
            <h4>All Recipes</h4>
          </div>
          <SearchIcon />
        </>
      ),
    },
    {
      to: "/recipes",
      className: "bento-item categories-box",
      children: (
        <>
          <div className="bento-text">
            <h4>
              Filter by
              <br />
              Category
            </h4>
            <p>Main, Dessert & more</p>
          </div>
        </>
      ),
    },
  ];

  return (
    <div className="home-page">
      <div className="bento-grid">
        {bentoItems.map((item, index) => (
          <Link
            key={index}
            to={item.to}
            className={item.className}
            // This style prop enables the staggered animation
            style={{ ...item.style, "--i": index }}
          >
            {item.children}
          </Link>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Home;
