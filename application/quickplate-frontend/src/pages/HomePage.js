import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Filters from "../components/Filters";  // Import the Filters component
import "../styles/HomePage.css";
import HomeFace from "../Images/HomeFace.png";

const HomePage = () => {
  const navigate = useNavigate();

  const [recommendedRecipes] = useState([
    { name: "Smashed Potato", tags: ["Birthday"], allergens: [], difficulty: "Easy", time: "< 15 minutes", rating: "Most Liked Recipe" },
    { name: "Smashed Potato", tags: ["Holidays"], allergens: ["Ingredients"], difficulty: "Medium", time: "> 15 minutes", rating: "Most Liked Recipe" },
    { name: "Smashed Potato", tags: ["Anniversaries"], allergens: [], difficulty: "Easy", time: "< 15 minutes", rating: "" },
  ]);
  const [trendingRecipes] = useState([
    { name: "Smashed Potato" },
    { name: "Smashed Potato" },
    { name: "Smashed Potato" },
  ]);
  const [results, setResults] = useState([]);
  const [searchInfo, setSearchInfo] = useState(
    "Please search a recipe or choose an easy-to-cook meal below..."
  );

  const navigateRecipeDetails = () => {
    navigate('/RecipeDetail');
  };

  return (
    <div className="homepage">
      <Header />
      
      {/* Filters Section - Overlay on top of the background image */}
      <div className="filters-overlay">
        <Filters
          recommendedRecipes={recommendedRecipes}
          setResults={setResults}
          setSearchInfo={setSearchInfo}
        />
      </div>

      {/* Full-Page Background Image */}
      <div className="full-page-background">
        <img src={HomeFace} alt="Home Background" className="background-image" />
        
        {/* Text Overlay */}
        <div className="text-overlay">
          <h1>Transforming Everyday Ingredients into Extraordinary Meals with Ease and Joy</h1>
          <h2>QuickPlate: Where Creativity Meets Convenience...</h2>
        </div>
      </div>
      
      {/* Recipes Section */}
      <section id="recipes">
        <p className="recipe-info">{searchInfo}</p>
        <div className="recipes-grid">
          {results.length > 0
            ? results.map((result, index) => (
                <div key={index} className="recipe-item">
                  <button className="clickable-area" onClick={() => navigateRecipeDetails(result)}>
                    <div className="recipe-card"> </div>
                    <div className="recipe-name">{result.name}</div>
                  </button>
                </div>
              ))
            : recommendedRecipes.map((recipe, index) => (
                <div key={index} className="recipe-item">
                  <button className="clickable-area" onClick={() => navigateRecipeDetails(recipe)}>
                    <div className="recipe-card"></div>
                    <div className="recipe-name">{recipe.name}</div>
                  </button>
                </div>
              ))}
        </div>
        {/* Trending Recipes Section - Show only if no search results */}
        {results.length === 0 && (
          <>
            <h3>Trending Recipes:</h3>
            <div className="recipes-grid">
              {trendingRecipes.map((recipe, index) => (
                <div key={index} className="recipe-item">
                  <button className="clickable-area" onClick={() => navigateRecipeDetails(recipe)}>
                    <div className="recipe-card"></div>
                    <div className="recipe-name">{recipe.name}</div>
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
      <Footer />
    </div>
  );
};

export default HomePage;
