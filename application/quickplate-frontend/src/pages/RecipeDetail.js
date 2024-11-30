import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Ensure useNavigate is imported
import "../styles/RecipeDetail.css";

const RecipeDetail = () => {
  const navigate = useNavigate();
  // eslint-disable-next-line no-unused-vars
  const [applianceFilter, setApplianceFilter] = useState([]);
  const [likes, setLikes] = useState(0); // State to manage likes count
  // eslint-disable-next-line no-unused-vars
  const [neededIngredients, setNeededIngredients] = useState([]); 

  const handleSaveRecipeClick = () => {
    navigate("/AccessRestricted"); // Ensure the path matches the route in App.js
  };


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
      "Serve hot and enjoy!"
    ],
  };

  // const handleSaveRecipeClick = () => {
  //   navigate("/access-restricted"); // Redirects to AccessRestricted page
  // };
  const handleApplianceChange = (event) => {
    const selectedAppliance = event.target.value;
    setApplianceFilter((prevFilter) => {
      if (prevFilter.includes(selectedAppliance)) {
        return prevFilter.filter((appliance) => appliance !== selectedAppliance);
      } else {
        return [...prevFilter, selectedAppliance];

        navigate("/access-restricted");
      }
    });
  };

  
  const handleLikeClick = () => {
    setLikes(likes + 1); // Increment the likes count
  };


  const handleAddIngredient = (ingredient) => {
    setNeededIngredients((prevList) => [...prevList, ingredient]);
  };

  return (
    <div className="homepage">
      <header className="header">
        <Link to="/" className="logo">
          <h1>QuickPlate</h1>
        </Link>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search Your Next Food Recipe"
            className="search-input"
          />
          <button className="search-button">🔍</button>
        </div>
        <div className="login-signup">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>
          <Link to="/signup">
            <button className="signup-btn">SignUp</button>
          </Link>
        </div>
      </header>

      {/* Filters and Recipe Section */}
      <div className="content">
        {/* Filters Section */}
        <aside className="filters">
          <h3>Filters</h3>
          <ul>
            <li>
              <h4>Filter by Cooking Appliance</h4>
              <div className="filter-item">
                <label htmlFor="oven">
                  <input
                    type="checkbox"
                    id="oven"
                    value="Oven"
                    onChange={handleApplianceChange}
                  />
                  Oven
                </label>
              </div>
              <div className="filter-item">
                <label htmlFor="stovetop">
                  <input
                    type="checkbox"
                    id="stovetop"
                    value="Stovetop"
                    onChange={handleApplianceChange}
                  />
                  Stovetop
                </label>
              </div>
              <div className="filter-item">
                <label htmlFor="microwave">
                  <input
                    type="checkbox"
                    id="microwave"
                    value="Microwave"
                    onChange={handleApplianceChange}
                  />
                  Microwave
                </label>
              </div>
            </li>
            <li>Filter by Ingredients</li>
            <li>Filter by Tags (Events)</li>
            <li>Filter by Excluded Ingredients</li>
          </ul>
        </aside>

        {/* Recipe Section */}
        <section className="recipes">
          <h3>{recipe.title}</h3>
          <div className="recipe-image-info">
            <img src="/recipe-image.jpg" alt={recipe.title} className="recipe-image" />
            <div className="recipe-info">
              <p><strong>Prep Time:</strong> 20 minutes</p>
              <p><strong>Calories:</strong> 300 kcal</p>
              <p><strong>Servings:</strong> 2</p>
            </div>
          </div>

          {/* Button Section */}
          <div className="button-section">
            <button className="vegetarian-btn">Vegetarian</button>
            <button className="beginner-btn">Beginner</button>
            <button className="likes-btn" onClick={handleLikeClick}>
              👍 Likes {likes}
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
                          onClick={() => handleAddIngredient(ingredient.item)}
                        >
                          Add to List
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button className="save-recipe-btn" onClick={handleSaveRecipeClick}>
                Save Recipe
              </button>
              </div>
            <div className="directions">
              <h4>Directions:</h4>
              <ol>
                {recipe.directions.map((direction, index) => (
                  <li key={index}>{direction}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </div>

      {/* Footer Section */}
      <footer className="footer">
        <a href="#">About Us</a>
        <a href="#">Privacy</a>
        <a href="#">Contact Us</a>
        <a href="#">Security</a>
      </footer>
    </div>
  );
};

export default RecipeDetail;
