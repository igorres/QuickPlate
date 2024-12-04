import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Filters from "../components/Filters";  // Import the Filters component
import "../styles/HomePage.css";

import { search } from "../services/api";

const info={
  exclude: ['peanut', 'dairy'],
  include: ['chicken', 'Sugar'],
  difficulty: 'med'
}


const HomePage = () => {
  const navigate = useNavigate();

  // State to track user login status
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if the user is logged in
    const loggedInUser = localStorage.getItem("user");
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser)); // Parse and set user info
    }
  }, []); // Run only once on component mount

  const handleLogout = () => {
    // Clear user session and state
    localStorage.removeItem("user");
    setUser(null); // Reset user state
    navigate("/"); // Redirect to the homepage after logout
  };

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


  // Filters state variables
  const [tagsFilter, setTagsFilter] = useState([]);
  const [allergensFilter, setAllergensFilter] = useState([]);
  const [difficultyLevel, setDifficultyLevel] = useState("");
  const [timeFilter, setTimeFilter] = useState("");
  const [ratingsFilter, setRatingsFilter] = useState("");

  // Filter change handler
  const handleFilterChange = (event, filterSetter) => {
    const value = event.target.value;
    filterSetter((prevFilter) =>
      prevFilter.includes(value)
        ? prevFilter.filter((item) => item !== value)
        : [...prevFilter, value]
    );

  };

  // Search handler
  const handleSearch = (query) => {
    const filteredResults = recommendedRecipes.filter((recipe) => {
      const matchesQuery = query ? recipe.name.toLowerCase().includes(query.toLowerCase()) : true;
      const matchesTags = tagsFilter.length ? tagsFilter.every((tag) => recipe.tags.includes(tag)) : true;
      const matchesAllergens = allergensFilter.length ? allergensFilter.every((allergen) => recipe.allergens.includes(allergen)) : true;
      const matchesDifficulty = difficultyLevel ? recipe.difficulty === difficultyLevel : true;
      const matchesTime = timeFilter ? recipe.time === timeFilter : true;
      const matchesRatings = ratingsFilter ? recipe.rating === ratingsFilter : true;

      return matchesQuery && matchesTags && matchesAllergens && matchesDifficulty && matchesTime && matchesRatings;
    });

    setResults(filteredResults);
    setSearchInfo(
      filteredResults.length > 0
        ? `Search results for "${query}" with applied filters`
        : "No results found. Here are some recommendations you might like:"
    );
  };

  // Clear all filters
  const clearFilters = () => {
    setTagsFilter([]);
    setAllergensFilter([]);
    setDifficultyLevel("");
    setTimeFilter("");
    setRatingsFilter("");
    setResults([]);
    setSearchInfo("Please search a recipe or choose an easy-to-cook meal below...");
  };

  const navigateRecipeDetails = (recipe) => {
    console.log(`Navigating to details for ${recipe.name}`); // Replace with actual navigation logic

  };

  return (
    <div className="homepage">

      {/* Use the Header component */}
      <Header onSearch={handleSearch} />

      {/* Content Section */}

      <div className="content">
        {/* Filters Section */}
        <aside className="filters">
          <div className="filter-header">
            <h3>Filters</h3>
            <button className="clear-btn" onClick={clearFilters}>
              Clear
            </button>
          </div>

          {/* Tags Filter */}
          <div className="filter-group">
            <h4>Tags</h4>
            {["Birthday", "Holidays", "Anniversaries", "Sports gatherings", "Social gatherings"].map((tag) => (
              <label key={tag}>
                <input
                  type="checkbox"
                  value={tag}
                  onChange={(e) => handleFilterChange(e, setTagsFilter)}
                  checked={tagsFilter.includes(tag)}
                />{" "}
                {tag}
              </label>
            ))}
          </div>

          {/* Food Allergens Filter */}
          <div className="filter-group">
            <h4>Food Allergens</h4>
            <label>
              <input
                type="checkbox"
                value="Ingredients"
                onChange={(e) => handleFilterChange(e, setAllergensFilter)}
                checked={allergensFilter.includes("Ingredients")}
              />{" "}
              Ingredients
            </label>
          </div>

          {/* Difficulty Filter */}
          <div className="filter-group">
            <h4>Difficulty</h4>
            {["Easy", "Medium", "Hard"].map((level) => (
              <label key={level}>
                <input
                  type="radio"
                  name="difficulty"
                  value={level}
                  checked={difficultyLevel === level}
                  onChange={(e) => setDifficultyLevel(e.target.value)}
                />{" "}
                {level}
              </label>
            ))}
          </div>

          {/* Time Filter */}
          <div className="filter-group">
            <h4>Time</h4>
            {["< 15 minutes", "> 15 minutes"].map((timeOption) => (
              <label key={timeOption}>
                <input
                  type="radio"
                  name="time"
                  value={timeOption}
                  checked={timeFilter === timeOption}
                  onChange={(e) => setTimeFilter(e.target.value)}
                />{" "}
                {timeOption}
              </label>
            ))}
          </div>

          {/* Ratings Filter */}
          <div className="filter-group">
            <h4>Ratings</h4>
            <label>
              <input
                type="radio"
                name="ratings"
                value="Most Liked Recipe"
                checked={ratingsFilter === "Most Liked Recipe"}
                onChange={(e) => setRatingsFilter(e.target.value)}
              />{" "}
              Most Liked Recipe
            </label>
          </div>
        </aside>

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
