


import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/UploadRecipe.css";

const UploadRecipe = () => {
  const [recipeName, setRecipeName] = useState("");
  const [prepTime, setPrepTime] = useState("");
  const [cookTime, setCookTime] = useState("");
  const [ingredients, setIngredients] = useState([
    { name: "Tomato", quantity: "1", unit: "tsp" },
    { name: "Salt", quantity: "1/2", unit: "tsp" },
    { name: "Pepper", quantity: "1", unit: "tsp" },
    { name: "Water", quantity: "1", unit: "C" },
    { name: "Bucatini", quantity: "1", unit: "lb" },
  ]);
  const [instructions, setInstructions] = useState([
    "Step 1 instruction",
    "Step 2 instruction",
    "Step 3 instruction",
    "Step 4 instruction",
    "Step 5 instruction",
  ]);
  const [difficulty, setDifficulty] = useState("Easy");
  const [recipeImage, setRecipeImage] = useState(null);

  const handleAddIngredient = () => {
    setIngredients([...ingredients, { name: "", quantity: "", unit: "" }]);
  };

  const handleAddInstruction = () => {
    setInstructions([...instructions, ""]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      recipeName,
      prepTime,
      cookTime,
      ingredients,
      instructions,
      difficulty,
      recipeImage,
    });
  };

  return (
    <div className="upload-recipe-container">

        
      <h1 className="title">Upload New Recipe</h1>

      <div className="form-container">
        {/* Left Section */}
        <div className="left-section">
          <div className="input-group">
            <label>Enter recipe name:</label>
            <input
              type="text"
              placeholder="Enter recipe name"
              value={recipeName}
              onChange={(e) => setRecipeName(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Enter prep time:</label>
            <input
              type="text"
              placeholder="Enter prep time"
              value={prepTime}
              onChange={(e) => setPrepTime(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Enter cook time:</label>
            <input
              type="text"
              placeholder="Enter cook time"
              value={cookTime}
              onChange={(e) => setCookTime(e.target.value)}
            />
          </div>

          <h2>Ingredient</h2>
          {ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-row">
              <input
                type="text"
                value={ingredient.name}
                placeholder="Ingredient"
              />
              <input
                type="text"
                value={ingredient.quantity}
                placeholder="Quantity"
              />
              <input type="text" value={ingredient.unit} placeholder="Unit" />
            </div>
          ))}
          <button className="add-more" onClick={handleAddIngredient}>
            Add more
          </button>

          <h2>Recipe instructions</h2>
          {instructions.map((step, index) => (
            <div key={index} className="instruction-row">
              <textarea
                rows="2"
                value={step}
                placeholder={`Step ${index + 1} instruction`}
              />
            </div>
          ))}
          <button className="add-more" onClick={handleAddInstruction}>
            Add more
          </button>

          
      <div className="button-group">
        <button className="cancel-button">Cancel</button>
        <button className="save-button" onClick={handleSubmit}>
          Save Recipe
        </button>
      </div>
        </div>

        {/* Right Section */}
        <div className="right-section">
          <h2>Upload Recipe Image</h2>
          <div className="image-upload">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setRecipeImage(e.target.files[0])}
            />
          </div>

          <h2>Select Recipe Difficulty</h2>
          <div className="difficulty-options">
            <label>
              <input
                type="radio"
                value="Easy"
                checked={difficulty === "Easy"}
                onChange={(e) => setDifficulty(e.target.value)}
              />
              Easy
            </label>
            <label>
              <input
                type="radio"
                value="Medium"
                checked={difficulty === "Medium"}
                onChange={(e) => setDifficulty(e.target.value)}
              />
              Medium
            </label>
            <label>
              <input
                type="radio"
                value="Hard"
                checked={difficulty === "Hard"}
                onChange={(e) => setDifficulty(e.target.value)}
              />
              Hard
            </label>
          </div>
        </div>
      </div>
      
{/* 
      <div className="button-group">
        <button className="cancel-button">Cancel</button>
        <button className="save-button" onClick={handleSubmit}>
          Save Recipe
        </button>
      </div> */}
      
    </div>

  );
};

export default UploadRecipe;
