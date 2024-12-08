import React from "react";
import Header from "../components/Header"; // Assuming Header is in the components folder
import Footer from "../components/Footer"; // Assuming Footer is in the components folder
import "../styles/UploadRecipe.css";

const UploadRecipe = () => {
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
                />
              </div>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Enter prep time"
                  className="styled-input"
                />
              </div>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Enter cook time"
                  className="styled-input"
                />
              </div>
            </div>

            <div className="recipe-grid">
              {/* Ingredient Section */}
              <div className="ingredients-section">
                <h3>Ingredient</h3>
                <input type="text" className="ingredient-input" value="Tomato" />
                <input type="text" className="ingredient-input" value="Salt" />
                <input type="text" className="ingredient-input" value="Pepper" />
                <input type="text" className="ingredient-input" value="Water" />
                <input type="text" className="ingredient-input" value="Bucatini" />
                <input type="text" className="ingredient-input" value="Basil" />
                <button className="add-more">Add more</button>
              </div>

              {/* Quantity Section */}
              <div className="quantity-section">
                <h3>Quantity</h3>
                <input type="text" className="quantity-input" value="1" />
                <input type="text" className="quantity-input" value="1/2" />
                <input type="text" className="quantity-input" value="1" />
                <input type="text" className="quantity-input" value="1" />
                <input type="text" className="quantity-input" value="1" />
                <input type="text" className="quantity-input" value="1" />
              </div>

              {/* Unit Section */}
              <div className="unit-section">
                <h3>Unit</h3>
                <input type="text" className="unit-input" value="tsp" />
                <input type="text" className="unit-input" value="tsp" />
                <input type="text" className="unit-input" value="tsp" />
                <input type="text" className="unit-input" value="C" />
                <input type="text" className="unit-input" value="lb" />
                <input type="text" className="unit-input" value="-" />
              </div>

              {/* Recipe Instructions Section */}
              <div className="instructions-section">
                <h3>Recipe Instructions</h3>
                <div className="instructions-box">
                  <textarea className="instruction-input">Step 1 instruction</textarea>
                  <textarea className="instruction-input">Step 2 instruction</textarea>
                  <textarea className="instruction-input">Step 3 instruction</textarea>
                  <textarea className="instruction-input">Step 4 instruction</textarea>
                  <textarea className="instruction-input">Step 5 instruction</textarea>
                </div>
                <button className="add-more">Add more</button>
              </div>
            </div>

            {/* Cancel and Save Buttons */}
            <div className="action-buttons">
              <button className="cancel-button">Cancel</button>
              <button className="save-button">Save Recipe</button>
            </div>
          </div>

         {/* Right Section */}
         <div className="right-section">
            <h3 className="section-title">Upload Recipe Image</h3>
            <div className="upload-box">
              <div className="image-placeholder"></div>
            </div>

            <h3 className="difficulty-title">Select Recipe Difficulty</h3>
  <div className="difficulty-options">
    <div className="difficulty-item">
      <div className="difficulty-icon green"></div>
      <input type="radio" name="difficulty" />
    </div>
    <div className="difficulty-item">
      <div className="difficulty-icon yellow"></div>
      <input type="radio" name="difficulty" />
    </div>
    <div className="difficulty-item">
      <div className="difficulty-icon red"></div>
      <input type="radio" name="difficulty" />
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
