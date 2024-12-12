import React, { useState } from "react";
import Header from "../components/Header"; // Assuming Header is in the components folder
import Footer from "../components/Footer"; // Assuming Footer is in the components folder
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate
import "../styles/UploadRecipe.css";
import { uploadRecipe } from "../services/api";

const UploadRecipe = () => {
  const [formData, setFormData] = useState({
    recipeName: "",
    prepTime: "",
    cookTime: "",
    ingredients: ["Tomato", "Salt", "Pepper", "Water", "Bucatini", "Basil"],
    quantities: ["1", "1/2", "1", "1", "1", "1"],
    units: ["tsp", "tsp", "tsp", "C", "lb", "-"],
    instructions: [
      "Step 1 instruction",
      "Step 2 instruction",
      "Step 3 instruction",
      "Step 4 instruction",
      "Step 5 instruction",
    ],
    difficulty: "",
    image: null,
  });

  const navigate = useNavigate(); // Initialize useNavigate

  // Handle form data changes
  const handleInputChange = (field, value) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
  };

  // Add more ingredients or instructions
  const handleAddIngredient = () => {
    setFormData((prevData) => ({
      ...prevData,
      ingredients: [...prevData.ingredients, ""],
      quantities: [...prevData.quantities, ""],
      units: [...prevData.units, ""],
    }));
  };

  const handleAddInstruction = () => {
    setFormData((prevData) => ({
      ...prevData,
      instructions: [...prevData.instructions, ""],
    }));
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setFormData((prevData) => ({ ...prevData, image: file }));
  };


  // NEED TO FIX THIS FOR UPLOAD RECIPE
  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    // try {
    //   //window.alert("Sign Up Successful!");
    //   const result = await uploadRecipe(formData);
    //   console.log("Recipe added successfully:", result);
    //   navigate("/Profile"); // Navigate to Profile page
    // } catch (error) {
    //   console.error("Add Recipe failed:", error.message);
    //   window.alert("Recipe failed. Please try again.");
    // }

    if(!formData.recipeName){
      alert("Recipe name is required");
      return;
    }
    try {
      // Replace with your backend API endpoint
      const response = await fetch("http://localhost:5001/api/UploadRecipe", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        alert("Recipe saved successfully!");
        setFormData({
          recipeName: "",
          prepTime: "",
          cookTime: "",
          ingredients: [],
          quantities: [],
          units: [],
          instructions: [],
          difficulty: "",
          image: null,
        });
      } else {
        alert("Failed to save recipe to DB.");
      }
    } catch (error) {
      console.error("Error saving recipe:", error);
      alert("An error occurred.");
    }
  };

  // Handle form reset
  const handleCancel = () => {
    setFormData({
      recipeName: "",
      prepTime: "",
      cookTime: "",
      ingredients: [],
      quantities: [],
      units: [],
      instructions: [],
      difficulty: "",
      image: null,
    });
  };

  return (
    <div className="page-container">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="main-content">
        <div className="flex-container">
          {/* Left Section */}
          <div className="left-section">
            {/* Title */}
            <h1 className="upload-recipe-title">Upload New Recipe</h1>

            {/* Input Fields */}
            <div className="input-container">
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Enter recipe name"
                  className="styled-input"
                  value={formData.recipeName}
                  onChange={(e) =>
                    handleInputChange("recipeName", e.target.value)
                  }
                />
              </div>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Enter prep time"
                  className="styled-input"
                  value={formData.prepTime}
                  onChange={(e) => handleInputChange("prepTime", e.target.value)}
                />
              </div>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Enter cook time"
                  className="styled-input"
                  value={formData.cookTime}
                  onChange={(e) => handleInputChange("cookTime", e.target.value)}
                />
              </div>
            </div>

            <div className="recipe-grid">
              {/* Ingredient Section */}
              <div className="ingredients-section">
                <h3>Ingredient</h3>
                {formData.ingredients.map((ingredient, index) => (
                  <input
                    key={index}
                    type="text"
                    className="ingredient-input"
                    value={ingredient}
                    onChange={(e) => {
                      const updatedIngredients = [...formData.ingredients];
                      updatedIngredients[index] = e.target.value;
                      handleInputChange("ingredients", updatedIngredients);
                    }}
                  />
                ))}
                <button className="add-more" onClick={handleAddIngredient}>
                  Add more
                </button>
              </div>

              {/* Quantity Section */}
              <div className="quantity-section">
                <h3>Quantity</h3>
                {formData.quantities.map((quantity, index) => (
                  <input
                    key={index}
                    type="text"
                    className="quantity-input"
                    value={quantity}
                    onChange={(e) => {
                      const updatedQuantities = [...formData.quantities];
                      updatedQuantities[index] = e.target.value;
                      handleInputChange("quantities", updatedQuantities);
                    }}
                  />
                ))}
              </div>

              {/* Unit Section */}
              <div className="unit-section">
                <h3>Unit</h3>
                {formData.units.map((unit, index) => (
                  <input
                    key={index}
                    type="text"
                    className="unit-input"
                    value={unit}
                    onChange={(e) => {
                      const updatedUnits = [...formData.units];
                      updatedUnits[index] = e.target.value;
                      handleInputChange("units", updatedUnits);
                    }}
                  />
                ))}
              </div>

              {/* Recipe Instructions Section */}
              <div className="instructions-section">
                <h3>Recipe Instructions</h3>
                <div className="instructions-box">
                  {formData.instructions.map((instruction, index) => (
                    <textarea
                      key={index}
                      className="instruction-input"
                      value={instruction}
                      onChange={(e) => {
                        const updatedInstructions = [...formData.instructions];
                        updatedInstructions[index] = e.target.value;
                        handleInputChange("instructions", updatedInstructions);
                      }}
                    />
                  ))}
                </div>
                <button className="add-more" onClick={handleAddInstruction}>
                  Add more
                </button>
              </div>
            </div>

            {/* Cancel and Save Buttons */}
            <div className="action-buttons">
              <button className="cancel-button" onClick={handleCancel}>
                Cancel
              </button>
              <button className="save-button" onClick={handleSubmit}>
                Save Recipe
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="right-section">
            <h3 className="section-title">Upload Recipe Image</h3>
            <div className="upload-box">
              <input
                type="file"
                accept="image/*"
                className="image-placeholder"
                onChange={handleImageUpload}
              />
            </div>

            <h3 className="difficulty-title">Select Recipe Difficulty</h3>
            <div className="difficulty-options">
              <div className="difficulty-item">
                <div className="difficulty-icon green"></div>
                <input
                  type="radio"
                  name="difficulty"
                  value="Easy"
                  onChange={(e) =>
                    handleInputChange("difficulty", e.target.value)
                  }
                />
              </div>
              <div className="difficulty-item">
                <div className="difficulty-icon yellow"></div>
                <input
                  type="radio"
                  name="difficulty"
                  value="Medium"
                  onChange={(e) =>
                    handleInputChange("difficulty", e.target.value)
                  }
                />
              </div>
              <div className="difficulty-item">
                <div className="difficulty-icon red"></div>
                <input
                  type="radio"
                  name="difficulty"
                  value="Hard"
                  onChange={(e) =>
                    handleInputChange("difficulty", e.target.value)
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default UploadRecipe;
