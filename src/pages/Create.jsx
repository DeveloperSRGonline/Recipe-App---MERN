import { useForm } from "react-hook-form";
import "./Create.scss";
import { nanoid } from "nanoid";
import { useContext } from "react";
import { recipecontext } from "../context/RecipeContext";

const Create = () => {
  const { data, setData } = useContext(recipecontext);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const submitHandler = (recipe) => {
    recipe.id = nanoid();


    // const copydata = [...data]
    // copydata.push(recipe)
    // setData(copydata)

    // stopped at 1:06 jobready react class 52 project 1

    setData([...data,recipe])
    reset();
  };

  return (
    <div className="create-page">
      <form className="create-form" onSubmit={handleSubmit(submitHandler)}>
        <h1>Add New Recipe 🥗</h1>

        <div className="form-group">
          <label htmlFor="title">Recipe Title</label>
          <input
            id="title"
            type="text"
            placeholder="e.g., Spicy Tomato Pasta"
            {...register("title")}
          />
          <small className="error-message">{errors.title?.message}</small>
        </div>

        <div className="form-group">
          <label htmlFor="image">Recipe Image</label>
          <input
            id="image"
            type="file"
            accept="image/*"
            {...register("image")}
          />
          <small className="error-message">{errors.image?.message}</small>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            placeholder="Brief description of the recipe..."
            {...register("description")}
          ></textarea>
          <small className="error-message">{errors.description?.message}</small>
        </div>

        <div className="form-group">
          <label htmlFor="instructions">Instructions</label>
          <textarea
            id="instructions"
            placeholder="Write comma seperated instructions..."
            {...register("instructions")}
          ></textarea>
          <small className="error-message">
            {errors.instructions?.message}
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select id="category" {...register("category")}>
            <option value="">-- Select a Category --</option>
            <option value="main">Main Dish</option>
            <option value="side">Side Dish</option>
            <option value="dessert">Dessert</option>
            <option value="snack">Snack</option>
            <option value="drink">Drink</option>
          </select>
          <small className="error-message">{errors.category?.message}</small>
        </div>

        <button type="submit" className="submit-btn">
          Add Recipe
        </button>
      </form>
    </div>
  );
};

export default Create;
