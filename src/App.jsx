import "./App.css";
import Layout from "./layout/layout";
import { Routes, Route } from "react-router-dom";
import RecipeList from "./components/RecipeList";
import RecipeDetail from "./components/RecipeDetail";
import AddRecipe from "./components/AddRecipe";
import EditRecipe from "./components/EditRecipe";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<RecipeList />} />
          <Route path="/recipedetail/:recipeid" element={<RecipeDetail />} />
          <Route path="/addrecipe" element={<AddRecipe />} />
          <Route path="/editrecipe/:recipeid" element={<EditRecipe />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
