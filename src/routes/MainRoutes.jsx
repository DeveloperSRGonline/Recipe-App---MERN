import { Route, Routes } from "react-router-dom"
import Home from "../pages/Home"
import Recipes from "../pages/Recipes"
import About from "../pages/About"
import Create from "../pages/Create"
import Favourite from "../pages/Favourite"
import RecipeDetail from "../pages/RecipeDetail"

const MainRoutes = () => {
  return <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/recipes" element={<Recipes />} />
    <Route path="/recipes/details/:id" element={<RecipeDetail />} />
    <Route path="/about" element={<About />} />
    <Route path="/create" element={<Create />} />
    <Route path="/favourite" element={<Favourite />} />
  </Routes>
}

export default MainRoutes