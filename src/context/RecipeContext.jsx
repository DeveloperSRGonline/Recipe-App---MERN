import { createContext, useEffect, useState } from "react";

export const recipecontext = createContext(null);

const RecipeContext = (props) => {
  const [data, setData] = useState([
    {
      id: "gK8F_Z9dX",
      title: "Spicy Tomato Pasta",
      image:
        "https://www.spicebangla.com/wp-content/uploads/2024/08/Spicy-Pasta-recipe-optimised-scaled.webp",
      description:
        "A quick and delicious pasta dish with a fiery arrabbiata sauce, fresh basil, and parmesan.",
      ingredients:
        "Pasta, Canned Tomatoes, Garlic, Red Chili Flakes, Olive Oil, Fresh Basil, Parmesan Cheese",
      instructions:
        "Boil pasta, Sauté garlic and chili flakes in olive oil, Add tomatoes and simmer for 15 mins, Stir in basil, Combine with pasta, Top with parmesan.",
      category: "main",
    },
    {
      id: "lP-q4vY_s",
      title: "Grilled Paneer & Vegs",
      image: "https://www.thespicehouse.com/cdn/shop/articles/Paneer_Masala_720x.jpg?v=1590679661",
      description:
        "Smoky, grilled paneer cubes served with a medley of roasted seasonal vegetables and a hint of chaat masala.",
      ingredients:
        "Paneer (Cottage Cheese), Broccoli, Bell Peppers, Zucchini, Olive Oil, Salt, Pepper, Chaat Masala, Lemon Juice, Turmeric",
      instructions:
        "Preheat oven to 400°F, Chop vegetables and toss with olive oil, salt, and pepper, Roast vegetables for 20-25 mins, Cube paneer and toss with turmeric, salt, and a little oil, Grill paneer until lightly charred, Squeeze lemon juice over paneer and vegs, Sprinkle with chaat masala before serving.",
      category: "main",
    },
    {
      id: "aB-c3D_eF",
      title: "Vegetable Curry",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTqdhWf11QGemceBd9RW55CClt10pUqFOznw&s",
      description:
        "A fragrant and comforting coconut milk-based curry packed with potatoes, carrots, and peas.",
      ingredients:
        "Coconut Milk, Curry Paste (Red or Yellow), Potatoes, Carrots, Onions, Peas, Ginger, Garlic",
      instructions:
        "Sauté onions, ginger, and garlic, Stir in curry paste and cook for 1 min, Add potatoes, carrots, and coconut milk, Simmer until vegetables are tender, Stir in peas and cook for 2 more mins, Serve with rice.",
      category: "main",
    },
    {
      id: "xY-z1A_bC",
      title: "Classic Chocolate Cake",
      image:
        "https://i2.wp.com/www.wyldflour.com/wp-content/uploads/2017/06/Chocolate-Birthday-Cake-3.jpg?ssl=1",
      description:
        "A rich, moist, and decadent chocolate cake topped with a creamy chocolate frosting.",
      ingredients:
        "Flour, Sugar, Cocoa Powder, Baking Soda, Eggs, Milk, Vegetable Oil, Vanilla Extract, Chocolate Frosting",
      instructions:
        "Preheat oven to 350°F, Whisk dry ingredients in a large bowl, In another bowl, whisk wet ingredients, Pour wet into dry and mix until just combined, Pour into greased cake pan, Bake for 30-35 mins, Let cool completely before frosting.",
      category: "dessert",
    },
    {
      id: "rS-t7U_vW",
      title: "Apple Crumble",
      image:
        "https://www.momontimeout.com/wp-content/uploads/2021/09/apple-crumble-square.jpeg",
      description:
        "Warm, baked apples topped with a sweet, crunchy oat and cinnamon crumble. Perfect with vanilla ice cream.",
      ingredients:
        "Apples, Lemon Juice, Sugar, Cinnamon, Flour, Rolled Oats, Brown Sugar, Butter, Vanilla Ice Cream",
      instructions:
        "Peel and slice apples, toss with lemon juice, sugar, and cinnamon, Place in baking dish, For crumble, mix flour, oats, brown sugar, and cold butter with fingers, Sprinkle over apples, Bake at 375°F for 40-45 mins.",
      category: "dessert",
    },
    {
      id: "mN-o5P_qR",
      title: "Avocado Toast",
      image:
        "https://www.jessicagavin.com/wp-content/uploads/2020/07/avocado-toast-20-1200.jpg",
      description:
        "The classic quick snack. Toasted sourdough topped with mashed avocado, salt, and red pepper flakes.",
      ingredients:
        "Sourdough Bread, Ripe Avocado, Salt, Red Pepper Flakes, Lemon Juice (optional), Everything Bagel Seasoning (optional)",
      instructions:
        "Toast bread to desired darkness, While toasting, mash avocado in a bowl, Add salt and lemon juice to avocado, Spread avocado mash on toast, Sprinkle with red pepper flakes and seasoning.",
      category: "snack",
    },
    {
      id: "jK-l9M_nO",
      title: "Hummus with Pita",
      image:
        "https://www.budgetbytes.com/wp-content/uploads/2022/06/Loaded-Hummus-Pita-close.jpg",
      description:
        "Creamy homemade hummus served with warm, fluffy pita bread and a drizzle of olive oil.",
      ingredients:
        "Canned Chickpeas, Tahini, Lemon Juice, Garlic, Olive Oil, Cumin, Salt, Pita Bread",
      instructions:
        "Blend chickpeas, tahini, lemon juice, garlic, cumin, and salt in a food processor until smooth, Stream in olive oil while blending, Serve in a bowl, drizzle with more olive oil, Warm pita bread, Cut pita into wedges.",
      category: "snack",
    },
    {
      id: "fG-h2I_jK",
      title: "Garlic Roasted Potatoes",
      image:
        "https://www.foodnetwork.com/content/dam/images/food/fullset/2003/9/29/0/ig1a07_roasted_potatoes.jpg",
      description:
        "Crispy on the outside, fluffy on the inside. These potatoes are roasted with garlic, rosemary, and olive oil.",
      ingredients:
        "Baby Potatoes, Olive Oil, Garlic Cloves (minced), Fresh Rosemary, Salt, Pepper",
      instructions:
        "Preheat oven to 425°F, Halve potatoes, Toss with olive oil, minced garlic, rosemary, salt, and pepper, Spread on a baking sheet, Roast for 30-35 mins, flipping halfway, until golden and crispy.",
      category: "side",
    },
    {
      id: "qR-s8T_uV",
      title: "Caprese Salad",
      image:
        "https://natashaskitchen.com/wp-content/uploads/2019/08/Caprese-Salad-6.jpg",
      description:
        "A simple and elegant Italian salad with fresh mozzarella, ripe tomatoes, basil, and a balsamic glaze.",
      ingredients:
        "Fresh Mozzarella, Ripe Tomatoes, Fresh Basil Leaves, Balsamic Glaze, Extra Virgin Olive Oil, Salt",
      instructions:
        "Slice tomatoes and mozzarella, Arrange alternating slices on a platter, Tuck fresh basil leaves between slices, Drizzle with olive oil and balsamic glaze, Sprinkle with salt.",
      category: "side",
    },
    {
      id: "zX-c1V_bN",
      title: "Strawberry Banana Smoothie",
      image:
        "https://lilluna.com/wp-content/uploads/2022/10/fruit-smoothie-resize-14.jpg",
      description:
        "A refreshing and healthy smoothie made with strawberries, banana, yogurt, and a splash of milk.",
      ingredients:
        "Frozen Strawberries, Ripe Banana, Greek Yogurt, Milk (Dairy or Almond), Honey (optional)",
      instructions:
        "Add all ingredients to a blender, Blend on high for 60 seconds or until smooth, Pour into a glass and serve immediately.",
      category: "drink",
    },
    {
      id: "vB-n7M_lK",
      title: "Perfect Iced Coffee",
      image:
        "https://palatesdesire.com/wp-content/uploads/2022/02/iced-coffee-recipe@palates-desire-4.jpg",
      description:
        "A simple, refreshing iced coffee to start your day. Easily customizable with your favorite milk and sweetener.",
      ingredients:
        "Cold Brew Coffee (or chilled strong coffee), Ice, Milk (or cream), Simple Syrup (optional)",
      instructions:
        "Fill a tall glass with ice, Pour cold brew coffee over the ice, leaving room for milk, Add milk and simple syrup to your liking, Stir and enjoy.",
      category: "drink",
    },
  ]);
 // --- NEW FAVOURITE LOGIC ---

  // 1. Add state to hold favourite recipes
  // We load from localStorage so your "likes" are saved
  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem("favourites");
    return saved ? JSON.parse(saved) : [];
  });

  // 2. Save favourites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  // 3. Function to add or remove a recipe from favourites
  const toggleFavourite = (recipe) => {
    const isFav = favourites.find((f) => f.id === recipe.id);

    if (isFav) {
      // It's already a favourite, so remove it
      setFavourites((prev) => prev.filter((f) => f.id !== recipe.id));
    } else {
      // It's not a favourite, so add it
      setFavourites((prev) => [...prev, recipe]);
    }
  };

  // --- END NEW LOGIC ---

  // console.log(data)

  // 4. Update the Provider value to include the new items
  return (
    <recipecontext.Provider
      value={{
        data,
        setData,
        favourites,       // <-- ADDED
        toggleFavourite,  // <-- ADDED
      }}
    >
      {props.children}
    </recipecontext.Provider>
  );
};

export default RecipeContext;