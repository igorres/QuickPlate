/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/UploadRecipe.css";

const UploadRecipe = () => {
    // values
    const [recipeName, setRecipeName] = useState("");
    const [preparationTime, setPreparationTime] = useState("");
    const [cookTime, setCookTime] = useState("");
    const [ingredientRows, setIngredientRows] = useState([
        { name: '', amount: '', unit: '' },
    ]);
    const [instructions, setInstructions] = useState(['']);
    const [recipeImage, setRecipeImage] = useState(null);
    const [recipeVideo, setRecipeVideo] = useState(null);
    const [difficulty, setDifficulty] = useState('Easy');
    

    // methods
    const handleIngredientChange = (index, field, value) => {
        const updatedRows = [...ingredientRows];
        updatedRows[index][field] = value;
        setIngredientRows(updatedRows);
    };
    const handleInstructionChange = (index, instruction) => {
        const updatedInstruction = [...instructions];
        updatedInstruction[index] = instruction;
        setInstructions(updatedInstruction);
    };

    const handleAddRow = () => {
        setIngredientRows([...ingredientRows, { name: '', amount: '', unit: '' }]);
    };
    const handleAddStep = () => {
        setInstructions([...instructions, '']);
    };

    const handleDeleteRow = (index) => {
    const updatedRows = ingredientRows.filter((_, i) => i !== index);
        setIngredientRows(updatedRows);
    };
    const handleDeleteStep = (index) => {
        const updatedSteps = instructions.filter((_, i) => i !== index);
        setInstructions(updatedSteps);
    };

    const handleSubmit = (event) => {
      event.preventDefault();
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

        {/* Body*/}
        <div className="uploadRecipe-container">
            {/* Info Section */}
            <section id="uploadRecipe-info-section" className="uploadRecipe-section">
                <h2>Upload New Recipe</h2>
                <div className="uploadRecipe-info-row">
                    <input 
                        type="text"
                        id="recipeName"
                        placeholder="Recipe name"
                        value={recipeName}
                        onChange={(e) => setRecipeName(e.target.value)}
                        required
                    />
                    <input
                        type="number"
                        id="preparationTime"
                        placeholder="Preparation time"
                        value={preparationTime}
                        onChange={(e) => setPreparationTime(e.target.value)}
                        required
                    />
                    <input
                        type="number"
                        id="cookTime"
                        placeholder="Enter cook time"
                        value={cookTime}
                        onChange={(e) => setCookTime(e.target.value)}
                        required
                    />
                </div>
            </section>

            {/* Ingredient Section */}
            <section id="uploadRecipe-ingredient-section" className="uploadRecipe-section">
                <div className="uploadRecipe-ingredient-row">
                    <h2 className="name">Ingredient</h2>
                    <h2 className="amount">Amount</h2>
                    <h2 className="unit">Unit</h2>
                </div>
                {ingredientRows.map((row, index) => (
                    <div key={index} className="uploadRecipe-ingredient-row">
                        <input 
                            className="name"
                            type="text"
                            placeholder="Ingredient Name"
                            value={row.name}
                            onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                            required
                        />
                        <input
                            className="amount"
                            type="number"
                            placeholder="Amount"
                            value={row.amount}
                            onChange={(e) => handleIngredientChange(index, 'amount', e.target.value)}
                            required
                        />
                        <input
                            className="unit"
                            type="text"
                            placeholder="Unit"
                            value={row.unit}
                            onChange={(e) => handleIngredientChange(index, 'unit', e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            className="delete-ingredient"
                            onClick={() => handleDeleteRow(index)}
                        >Delete</button> 
                    </div>
                ))}
                
                <button type="button" onClick={handleAddRow}>Add Row</button>
                
            </section>

            {/* Instruction Section */}
            <section id="uploadRecipe-instruction-section" className="uploadRecipe-section">
                <h2>Instructions</h2>
                <div className="uploadRecipe-instruction-step">
                    {instructions.map((step, index) => (
                        <div key={index} className="uploadRecipe-instruction-column">
                            <label>Step {index + 1}:</label>
                            <textarea
                                placeholder="Your description"
                                value={step}
                                onChange={(e) => handleInstructionChange(index, e.target.value)}
                                rows="3"
                                required
                            />
                            <button
                                type="button"
                                className="delete-button"
                                onClick={() => handleDeleteStep(index)}
                            >Delete</button>
                        </div>
                        ))}
                    <button type="button" onClick={handleAddStep}>Add Step</button>
                </div>
            </section>

            {/* upload Section */}
            <section id="uploadRecipe-upload-section" className="uploadRecipe-section">
                <h2>Upload Your Image</h2>
                <label htmlFor="recipeImage">Image:</label>
                <input 
                    type="file" 
                    id="recipeImage" 
                    value={recipeImage}
                    accept="image/*"
                    onChange={(e) => setRecipeImage(e.target.files[0])}
                ></input>
                <h2>Upload Your Video</h2>
                <label htmlFor="recipeVideo">Video:</label>
                <input 
                    type="file" 
                    id="recipeVideo"
                    value={recipeVideo} 
                    accept="video/*"
                    onChange={(e) => setRecipeVideo(e.target.files[0])}
                ></input>
                
                <div className="difficulty-section">
                    <h3>Choose Difficulty</h3>
                    <div>
                        <label>
                            <input 
                                type="radio" 
                                name="difficulty" 
                                value="Easy" 
                                checked={difficulty === 'Easy'}
                                onChange={(e) => setDifficulty(e.target.value)}
                        />Easy</label>
                    </div>
                    <div>
                        <label>
                            <input 
                                type="radio" 
                                name="difficulty" 
                                value="Medium" 
                                checked={difficulty === 'Medium'}
                                onChange={(e) => setDifficulty(e.target.value)}
                        />Medium</label>
                    </div>
                    <div>
                        <label>
                            <input 
                                type="radio" 
                                name="difficulty" 
                                value="Hard" 
                                checked={difficulty === 'Hard'}
                                onChange={(e) => setDifficulty(e.target.value)}
                        />Hard</label>
                    </div>
                </div>
            </section>

            {/* sumbit Section */}
            <section id="uploadRecipe-submit-section" className="uploadRecipe-section">
                <div className="uploadRecipe-submit-row">
                    <Link to="/Profile">
                        <button type="button">Cancel</button>
                    </Link>
                    <Link to="/Profile">
                        <button type="submit">Save Recipe</button>
                    </Link>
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

export default UploadRecipe;
