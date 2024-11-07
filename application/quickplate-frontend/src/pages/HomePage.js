import React, { useState } from "react";
import { Link } from "react-router-dom";
import {useNavigate} from 'react-router-dom';
import "../styles/HomePage.css";

const HomePage = () => {

  const navigate = useNavigate();

  const [query, setQuery] = useState("");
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

  // Filter state variables
  const [tagsFilter, setTagsFilter] = useState([]);
  const [allergensFilter, setAllergensFilter] = useState([]);
  const [difficultyLevel, setDifficultyLevel] = useState("");
  const [timeFilter, setTimeFilter] = useState("");
  const [ratingsFilter, setRatingsFilter] = useState("");

  // Update filters based on checkbox changes
  const handleFilterChange = (event, filterSetter) => {
    const value = event.target.value;
    filterSetter((prevFilter) =>
      prevFilter.includes(value)
        ? prevFilter.filter((item) => item !== value)
        : [...prevFilter, value]
    );
  };

  // Handle search submissions with combined filters
  const handleSearch = (event) => {
    event.preventDefault();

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

  // Reset filters
  const clearFilters = () => {
    setTagsFilter([]);
    setAllergensFilter([]);
    setDifficultyLevel("");
    setTimeFilter("");
    setRatingsFilter("");
    setResults([]);
    setSearchInfo("Please search a recipe or choose an easy-to-cook meal below...");
  };

  const navigateLoR = () => {

      navigate('/ListOfRecipes');
  };
  const navigateRecipeDetails = () => {

      navigate('/RecipeDetail');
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
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button onClick={navigateLoR} className="search-button">
            🔍
          </button>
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

      {/* Filters and Recipe Section */}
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
            <h4>Food allergens</h4>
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

        {/* Recipes Section */}
        <section className="recipes">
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

export default HomePage;
