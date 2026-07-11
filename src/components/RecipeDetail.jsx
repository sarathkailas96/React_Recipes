import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "./Modal";
const RecipeDetail = () => {
  const routeParams = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [recipeDetail, setRecipeDetail] = useState({});
  const [showModal, setShowModal] = useState(false);
  useEffect(() => {
    async function fetchRecipeDetail() {
      try {
        setLoading(true);
        const response = await fetch(
          `https://dummyjson.com/recipes/${routeParams.recipeid}`,
        );
        const jsonResponse = await response.json();
        setRecipeDetail(jsonResponse);
        setLoading(false);
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    }
    fetchRecipeDetail();
  }, []);
  const deleteRecipe = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://dummyjson.com/recipes/${routeParams.recipeid}`,
        {
          method: "DELETE",
        },
      );
      if (response.ok) {
        setLoading(false);
        navigate("/");
      }
    } catch (error) {
      setLoading(false);
      setError(true);
    }
  };
  const deleteConfirm = () => {
    setShowModal(false);
    deleteRecipe();
  };
  return (
    <div className="centered">
      {loading && <h1>Loading...</h1>}
      {error && <h1>Something went wrong...</h1>}
      <Modal
        show={showModal}
        title="Delete recipe ?"
        content="Recipe will get deleted permanently"
        confirmBtnText="Delete"
        onCancel={() => setShowModal(false)}
        onConfirm={() => deleteConfirm()}
      />
      <div className="detail-card">
        <img
          src={recipeDetail && recipeDetail.image ? recipeDetail.image : ""}
          alt="detail_iamge_failed"
        />
        <div className="detail-body">
          <div className="detail-actions">
            <button
              className="edit-btn"
              onClick={() => navigate(`/editrecipe/${routeParams.recipeid}`)}
            >
              Edit
            </button>
            <button className="delete-btn" onClick={() => setShowModal(true)}>
              Delete
            </button>
          </div>
          <h2>
            {recipeDetail && recipeDetail.name ? recipeDetail.name : null}
          </h2>
          <div className="recipe-meta">
            <p>
              <strong>Prep:</strong>
              {recipeDetail && recipeDetail.prepTimeMinutes
                ? recipeDetail.prepTimeMinutes
                : null}
              mins
            </p>
            <p>
              <strong>Cook:</strong>
              {recipeDetail && recipeDetail.cookTimeMinutes
                ? recipeDetail.cookTimeMinutes
                : null}
              mins
            </p>
            <p>
              <strong>Servings:</strong>
              {recipeDetail && recipeDetail.servings
                ? recipeDetail.servings
                : null}
            </p>
            <p>
              <strong>Difficulty:</strong>
              {recipeDetail && recipeDetail.difficulty
                ? recipeDetail.difficulty
                : null}
            </p>
            <p>
              <strong>Calories:</strong>
              {recipeDetail && recipeDetail.caloriesPerServing
                ? recipeDetail.caloriesPerServing
                : null}
              kcal
            </p>
            <p>
              <strong>Cuisine:</strong>
              {recipeDetail && recipeDetail.cuisine
                ? recipeDetail.cuisine
                : null}
            </p>
            <p>
              <strong>Rating:</strong>
              {recipeDetail && recipeDetail.rating ? recipeDetail.rating : null}
            </p>
          </div>
          <div className="ingredients">
            <h2>Ingredients</h2>
            <ul>
              {recipeDetail && recipeDetail.ingredients
                ? recipeDetail.ingredients.map((item) => <li>{item}</li>)
                : null}
            </ul>
          </div>
          <div className="instructions">
            <h2>Instructions</h2>
            <ol>
              {recipeDetail && recipeDetail.instructions
                ? recipeDetail.instructions.map((item) => <li>{item}</li>)
                : null}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RecipeDetail;
