import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
const EditRecipe = () => {
  const navigate = useNavigate();
  const routeParams = useParams();
  const [recipeData, setRecipeData] = useState({
    name: "",
    preptime: 0,
    cooktime: 0,
    servings: 0,
    difficulty: "Easy",
    calories: 0,
    instructions: "",
    ingredients: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    async function fetchDetail() {
      try {
        const response = await fetch(
          `https://dummyjson.com/recipes/${routeParams.recipeid}`,
        );
        if (response.ok) {
          const jsonResponse = await response.json();
          setRecipeData({
            name: jsonResponse.name,
            preptime: jsonResponse.prepTimeMinutes,
            cooktime: jsonResponse.cookTimeMinutes,
            servings: jsonResponse.servings,
            difficulty: jsonResponse.difficulty,
            calories: jsonResponse.caloriesPerServing,
            instructions: jsonResponse.instructions.join(","),
            ingredients: jsonResponse.ingredients.join(","),
          });
        }
      } catch (error) {
        console.log("error", error);
      }
    }
    fetchDetail();
  }, []);
  const handleChange = (event) => {
    setRecipeData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };
  const editRecipe = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://dummyjson.com/recipes/${routeParams.recipeid}`,
        {
          method: "PUT" /* or PATCH */,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(recipeData),
        },
      );
      if (response.ok) {
        setLoading(false);
        navigate("/");
      }
    } catch (error) {
      setError(true);
      setLoading(false);
    }
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    editRecipe(); 
  };
  return (
    <div className="centered">
      {loading && <h3>Loading...</h3>}
      {error && <h3>Error...</h3>}
      <div className="form-card">
        <h2>Edit Recipe</h2>
        <form onSubmit={handleSubmit}>
          <label>Recipe Name</label>
          <input
            type="text"
            name="name"
            value={recipeData.name}
            onChange={handleChange}
            required
          />
          <label>Prep Time (minutes)</label>
          <input
            type="number"
            name="preptime"
            value={recipeData.preptime}
            onChange={handleChange}
            required
          />
          <label>Cook Time</label>
          <input
            type="number"
            name="cooktime"
            value={recipeData.cooktime}
            onChange={handleChange}
            required
          />
          <label>Servings</label>
          <input
            type="number"
            name="servings"
            value={recipeData.servings}
            onChange={handleChange}
            required
          />
          <label>Difficulty</label>
          <select
            value={recipeData.difficulty}
            name="difficulty"
            onChange={handleChange}
          >
            <option value="Easy">Easy</option>
            <option value="Mediums">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <label>Calories Per Serving</label>
          <input
            type="number"
            name="calories"
            value={recipeData.calories}
            onChange={handleChange}
            required
          />
          <label>Ingredients (Comman separated values)</label>
          <textarea
            cols="50"
            rows="4"
            name="ingredients"
            onChange={handleChange}
            required
            value={recipeData.ingredients}
          />

          <label>Instructions (Comman separated values)</label>
          <textarea
            cols="50"
            rows="4"
            name="instructions"
            onChange={handleChange}
            required
            value={recipeData.instructions}
          />

          <button type="submit">Edit Recipe</button>
        </form>
      </div>
    </div>
  );
};

export default EditRecipe;
