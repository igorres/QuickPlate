import React, { useState, useEffect } from "react";
import "../styles/Filters.css";
import { useSharedState } from '../context/SharedStateContext';

const Filters = ({ recommendedRecipes, setResults, setSearchInfo, onSearch,  resetRecipeResultPage}) => {
  const {filterOption, setFilterOption} = useSharedState();
  const [tagsFilter, setTagsFilter] = useState([]);
  const [allergensFilter, setAllergensFilter] = useState([]);
  const [difficultyLevel, setDifficultyLevel] = useState("");
  const [timeFilter, setTimeFilter] = useState("");
  const [ratingsFilter, setRatingsFilter] = useState("");

  // load state from parent component (../context/SharedStateContext.js)
  useEffect(() => {
    // console.log("load from parent")
    // console.log(filterOption)
    if (filterOption) {
      setTagsFilter(filterOption.tagsFilter);
      setAllergensFilter(filterOption.allergensFilter);
      setDifficultyLevel(filterOption.difficultyLevel);
      setTimeFilter(filterOption.timeFilter);
      setRatingsFilter(filterOption.ratingsFilter);
    }// eslint-disable-next-line
  }, []);

  
  useEffect(() => {
    // Update parent component filter state when any filter changes
    const filters = {
      tagsFilter: tagsFilter,
      allergensFilter: allergensFilter,
      difficultyLevel,
      timeFilter,
      ratingsFilter,
    };
    // console.log("updating filteroption")
    
    setFilterOption(filters);// eslint-disable-next-line
    // console.log(filterOption)
  }, [tagsFilter, allergensFilter, difficultyLevel, timeFilter, ratingsFilter]);




  const handleFilterChange =  async (event, filterSetter) => {
    const value = event.target.value;
    // console.log("This is pass value: " + value)
    // console.log("this is setter: " + filterSetter)
    await filterSetter((prevFilter) =>
      prevFilter.includes(value)
        ? prevFilter.filter((item) => item !== value)
        : [...prevFilter, value]
    );
    // console.log('This is current tags:' +tagsFilter) 
    // console.log(filterOption)
  };

  const handleSearch = () => {
    if (onSearch) {
      onSearch();
      if (resetRecipeResultPage) {
        resetRecipeResultPage();
      }
    } 
  }

  // const handleSearch = (event) => {
  //   event.preventDefault();

  //   const filteredResults = recommendedRecipes.filter((recipe) => {
  //     const matchesTags = tagsFilter.length ? tagsFilter.every((tag) => recipe.tags.includes(tag)) : true;
  //     const matchesAllergens = allergensFilter.length ? allergensFilter.every((allergen) => recipe.allergens.includes(allergen)) : true;
  //     const matchesDifficulty = difficultyLevel ? recipe.difficulty === difficultyLevel : true;
  //     const matchesTime = timeFilter ? recipe.time === timeFilter : true;
  //     const matchesRatings = ratingsFilter ? recipe.rating === ratingsFilter : true;

  //     return matchesTags && matchesAllergens && matchesDifficulty && matchesTime && matchesRatings;
  //   });

  //   setResults(filteredResults);
  //   setSearchInfo(
  //     filteredResults.length > 0
  //       ? `Search results with applied filters`
  //       : "No results found. Here are some recommendations you might like:"
  //   );
  // };

  const clearFilters = () => {
    setTagsFilter([]);
    setAllergensFilter([]);
    setDifficultyLevel("");
    setTimeFilter("");
    setRatingsFilter("");
    // setResults([]);
    // setSearchInfo("Please search a recipe or choose an easy-to-cook meal below...");
  };

  return (
    <aside className="filters">
      <div className="filter-header">
        <h3>Filters</h3>
        <button className="clear-btn" onClick={clearFilters}>
          Clear
        </button>
      </div>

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

      <button onClick={handleSearch} className="search-btn">Apply Filters</button>
    </aside>
  );
};

export default Filters;
