import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Filters from "../components/Filters";  // Import the Filters component
import "../styles/HomePage.css";
import HomeFace from "../Images/HomeFace.png";
import { getRecommendedRecipes, getTrendingRecipes, fetchImage } from "../services/api";
import { useSharedState } from '../context/SharedStateContext';



const RecipeCard = ({ recipe }) => {
  const [imageSrc, setImageSrc] = useState(null);

  useEffect(() => {
    const fetchRecipeImage = async () => {
      try {
        const fetchedImage = await fetchImage(recipe.recipe_id);
        setImageSrc(fetchedImage);
      } catch (error) {
        console.error('Error fetching recipe image:', error);
      }
    };

    fetchRecipeImage();
  }, [recipe]); 

  return (
    <div className="recipe-card">
      {imageSrc ? (
        <img src={imageSrc} alt={recipe.recipe_name} />
      ) : (
        <p>Image not available</p>
      )}
    </div>
  );
};



const HomePage = () => {
  const navigate = useNavigate();

  // State to track user login status
  const [user, setUser] = useState(null);
  // const {setsearchValue} = useSharedState();
 


  useEffect(() => {
    // Check if the user is logged in
    const loggedInUser = sessionStorage.getItem("user");
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser)); // Parse and set user info
    }
  }, []); // Run only once on component mount

  const handleLogout = () => {
    // Clear user session and state
    sessionStorage.removeItem("user");
    setUser(null); // Reset user state
    navigate("/"); // Redirect to the homepage after logout
  };
 
  // const [recommendedRecipes] = useState(getRecommendedRecipes());

  const [recommendedRecipes, setRecommendedRecipes] = useState([
    {recipe_id: 9999, recipe_name: "Smashed Potato", tags: ["Birthday"], allergens: [], difficulty: "Easy", time: "< 15 minutes", rating: "Most Liked Recipe" },
    {recipe_id: 9999, recipe_name: "Smashed Potato", tags: ["Holidays"], allergens: ["Ingredients"], difficulty: "Medium", time: "> 15 minutes", rating: "Most Liked Recipe" },
    {recipe_id: 9999, recipe_name: "Smashed Potato", tags: ["Anniversaries"], allergens: [], difficulty: "Easy", time: "< 15 minutes", rating: "" },
    {recipe_id: 9999, recipe_name: "Smashed Potato", tags: ["Anniversaries"], allergens: [], difficulty: "Easy", time: "< 15 minutes", rating: "" },
    {recipe_id: 9999, recipe_name: "Smashed Potato", tags: ["Anniversaries"], allergens: [], difficulty: "Easy", time: "< 15 minutes", rating: "" },
    {recipe_id: 9999, recipe_name: "Smashed Potato", tags: ["Anniversaries"], allergens: [], difficulty: "Easy", time: "< 15 minutes", rating: "" },
    {recipe_id: 9999, recipe_name: "Smashed Potato", tags: ["Anniversaries"], allergens: [], difficulty: "Easy", time: "< 15 minutes", rating: "" },
  ]);
  const [trendingRecipes, setTrendingRecipes] = useState([
    { recipe_name: "Smashed Potato" },
    { recipe_name: "Smashed Potato" },
    { recipe_name: "Smashed Potato" },
  ]);
  const [results, setResults] = useState([]);
  const [searchInfo, setSearchInfo] = useState(
    "Please search a recipe or choose an easy-to-cook meal below..."
  );

  const navigateRecipeDetails = () => {
    navigate('/RecipeDetail');
  };

  // fetch recipes from the server
  useEffect( () => {
    const fetchRecipes = async () => {
      try {
        const recommend = await getRecommendedRecipes();
        // const tending = await getTrendingRecipes();
        
        setRecommendedRecipes(recommend);
        setTrendingRecipes(recommend);
      } catch (error) {
        console.log("Failed to load recipes. Please try again.");
      }
    }
    fetchRecipes();
  }, []);

  return (
    <div className="homepage">
      <Header user={user} onLogout={handleLogout} /> {/* Pass user info and logout handler */}
      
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
          <h1>QuickPlate: Where Creativity Meets Convenience...</h1>
          <h2>Transforming Everyday Ingredients into Extraordinary Meals with Ease and Joy</h2>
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
                    <RecipeCard recipe={recipe} />
                    <div className="recipe-name">{recipe.recipe_name}</div>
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
                    <RecipeCard recipe={recipe} />                    
                    <div className="recipe-name">{recipe.recipe_name}</div>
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
