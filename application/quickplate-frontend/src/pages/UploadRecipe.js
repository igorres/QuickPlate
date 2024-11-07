// src/pages/UploadRecipe.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/HomePage.css"; // Reusing the same CSS for header and footer styling
import "../styles/UploadRecipe.css"; // Separate CSS file for specific styling of the upload page

const UploadRecipe = () => {
  const [recipeName, setRecipeName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState(null);

  const handleImageUpload = (event) => {
    setImage(event.target.files[0]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Handle form submission, e.g., uploading data to the server
    console.log({
      recipeName,
      ingredients,
      instructions,
      image,
    });
  };

  return (
    <div className="homepage">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <h1>QuickPlate</h1>
        </div>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search your next meal here..."
            className="search-input"
          />
          <button className="search-button">🔍</button>
        </div>
        <div className="login-signup">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>
          <Link to="/signup">
            <button className="signup-btn">Sign Up</button>
          </Link>
        </div>
      </header>

      {/* Upload Recipe Form Section */}
      <div className="content upload-recipe-content">
        <h2>Upload Your Recipe</h2>
        <form className="upload-recipe-form" onSubmit={handleSubmit}>
          <label>
            Recipe Name:
            <input
              type="text"
              value={recipeName}
              onChange={(e) => setRecipeName(e.target.value)}
              required
            />
          </label>

          <label>
            Ingredients:
            <textarea
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              required
              placeholder="List ingredients, separated by commas"
            ></textarea>
          </label>

          <label>
            Instructions:
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              required
              placeholder="Step-by-step instructions"
            ></textarea>
          </label>

          <label>
            Upload Image:
            <input type="file" onChange={handleImageUpload} />
          </label>

          <button type="submit" className="submit-button">Submit Recipe</button>
        </form>
      </div>

      {/* Footer */}
      <footer className="footer">
        <a href="#">About us</a>
        <a href="#">Terms and Conditions</a>
        <a href="#">Our Privacy Policy</a>
        <a href="#">Contact us</a>
      </footer>
    </div>
  );
};

export default UploadRecipe;
