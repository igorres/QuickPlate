import React, {useEffect, useState} from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Filters from "../components/Filters"; // Import the new Filters component
import "../styles/RecipeDetail.css";
import { useNavigate } from "react-router-dom";

const RecipeDetail = () => {
  const [applianceFilter, setApplianceFilter] = useState([]);
  const [likes, setLikes] = useState(0); // State to manage likes count
  const [isLiked, setIsLiked] = useState(false); // State to track if the recipe is liked
  const [shoppingList, setShoppingList] = useState([]);
  const navigate = useNavigate();

  const recipe = {
    title: "Delicious Pasta",
    image: "path_to_your_image.jpg",
    ingredients: [
      { quantity: "200g", item: "Pasta" },
      { quantity: "2 tbsp", item: "Olive Oil" },
      { quantity: "1 clove", item: "Garlic, minced" },
      { quantity: "to taste", item: "Salt" },
      { quantity: "to taste", item: "Pepper" },
      { quantity: "for serving", item: "Parmesan cheese" },
    ],
    directions: [
      "Boil a large pot of water with a pinch of salt.",
      "Add 200g of pasta to the boiling water and cook according to the package instructions, until al dente.",
      "While the pasta is cooking, heat 2 tablespoons of olive oil in a large skillet over medium heat.",
      "Add 1 clove of minced garlic to the skillet and sauté until fragrant, about 1-2 minutes.",
      "Once the pasta is cooked, drain it but save a small cup of pasta water.",
      "Add the cooked pasta to the skillet with the garlic, tossing to coat in the olive oil.",
      "Season the pasta with salt and pepper to taste, adjusting as needed.",
      "If the pasta seems dry, add a small splash of the reserved pasta water to help coat the noodles.",
      "Transfer the pasta to serving plates, and garnish with freshly grated Parmesan cheese.",
      "Serve hot and enjoy!",
    ],
  };

  const handleLikeClick = () => {
    if (isLiked) {
      // If already liked, unlike the recipe
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      // If not liked, like the recipe
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  useEffect(() => {
    const savedList = localStorage.getItem("shoppingList");
    if(savedList){
      setShoppingList(JSON.parse(savedList));
    }
  }, []);

  const handleAddIngredient = (ingredient) => {
    const newIngredient = {
      id: Date.now(),
      item: ingredient.item,
      quantity: ingredient.quantity,
    };

    if(!shoppingList.includes(ingredient)){
      const updatedList = [...shoppingList,newIngredient];
      setShoppingList(updatedList);
      localStorage.setItem("shoppingList", JSON.stringify(updatedList));
      console.log(updatedList);
    }

  };

  const handleRemoveIngredient = (ingredient) => {
    const updatedList = shoppingList.filter((item) => item !== ingredient);
    setShoppingList(updatedList);
    localStorage.setItem("shoppingList", JSON.stringify(updatedList));
  };

  return (
    <div className="homepage">
      <Header />

      {/* Filters and Recipe Section */}
      <div className="content">
        <Filters />

        {/* Recipe Section */}
        <section className="recipes">
          <h3>{recipe.title}</h3>
          <div className="recipe-image-info">
            <img
              src="/recipe-image.jpg"
              alt={recipe.title}
              className="recipe-image"
            />
            <div className="recipe-info">
              <p>
                <strong>Prep Time:</strong> 20 minutes
              </p>
              <p>
                <strong>Calories:</strong> 300 kcal
              </p>
              <p>
                <strong>Servings:</strong> 2
              </p>
            </div>
          </div>

          {/* Button Section */}
          <div className="button-section">
            <button className="vegetarian-btn">Vegetarian</button>
            <button className="beginner-btn">Beginner</button>
            <button className="likes-btn" onClick={handleLikeClick}>
              {isLiked ? "Like 👍" : "Like 👍"} {likes}
            </button>
          </div>

          <div className="recipe-content">
            <div className="ingredients">
              <h4>Ingredients:</h4>
              <table>
                <thead>
                  <tr>
                    <th>Quantity</th>
                    <th>Ingredient</th>
                  </tr>
                </thead>
                <tbody>
                  {recipe.ingredients.map((ingredient, index) => (
                    <tr key={index}>
                      <td>{ingredient.quantity}</td>
                      <td>{ingredient.item}</td>
                      <td>
                        <button
                          className="add-ingredient-btn"
                          onClick={() => handleAddIngredient(ingredient)}
                        >
                          Add to List
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button className="save-recipe-btn">Save Recipe</button>
            </div>
            <div className="directions">
              <h4>Directions:</h4>
              <ol>
                {recipe.directions.map((direction, index) => (
                  <li key={index}>{direction}</li>
                ))}
              </ol>
            </div>
            <div className="shopping-list">
              <h4>Shopping List:</h4>
              {shoppingList.length > 0 ? (
                  <ul>
                    {shoppingList.map((ingredient, index) => (
                        <li key={index}>
                          {ingredient.item}{" "}
                          <button
                              onClick={() => handleRemoveIngredient(ingredient)}
                              className="remove-ingredient-button"
                          >
                            Remove
                          </button>
                        </li>
                    ))}
                  </ul>
              ) : (
                  <p>No items in shopping list.</p>
              )}
              <button onClick={() => navigate("/IngredientList")}>
                View Shopping List
              </button>
            </div>
          </div>
        </section>
      </div>
      <Footer/>
    </div>
  );
};

export default RecipeDetail;
