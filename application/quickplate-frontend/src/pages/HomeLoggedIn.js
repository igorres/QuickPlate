// import React, { useState } from "react";
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import { useNavigate } from "react-router-dom";
// import "../styles/HomeLoggedIn.css";

// const HomeLoggedIn = () => {
//   const navigate = useNavigate();
//   const [query, setQuery] = useState("");
//   const [recommendedRecipes] = useState([
//     { name: "Pasta" },
//     { name: "Pasta" },
//     { name: "Pasta" },
//   ]);
//   const [trendingRecipes] = useState([{ name: "Pasta" }, { name: "Pasta" }, { name: "Pasta" }]);
//   const [results, setResults] = useState([]);
//   const [searchInfo, setSearchInfo] = useState("Please search a recipe or choose an easy-to-cook meal below...");
//   const [tagsFilter, setTagsFilter] = useState([]);
//   const [allergensFilter, setAllergensFilter] = useState([]);
//   const [difficultyLevel, setDifficultyLevel] = useState("");
//   const [timeFilter, setTimeFilter] = useState("");
//   const [ratingsFilter, setRatingsFilter] = useState("");

//   const handleFilterChange = (event, filterSetter) => {
//     const value = event.target.value;
//     filterSetter((prevFilter) =>
//       prevFilter.includes(value) ? prevFilter.filter((item) => item !== value) : [...prevFilter, value]
//     );
//   };

//   const handleSearch = (event) => {
//     event.preventDefault();

//     const filteredResults = recommendedRecipes.filter((recipe) => {
//       const matchesQuery = query ? recipe.name.toLowerCase().includes(query.toLowerCase()) : true;
//       const matchesTags = tagsFilter.length ? tagsFilter.every((tag) => recipe.tags.includes(tag)) : true;
//       const matchesAllergens = allergensFilter.length ? allergensFilter.every((allergen) => recipe.allergens.includes(allergen)) : true;
//       const matchesDifficulty = difficultyLevel ? recipe.difficulty === difficultyLevel : true;
//       const matchesTime = timeFilter ? recipe.time === timeFilter : true;
//       const matchesRatings = ratingsFilter ? recipe.rating === ratingsFilter : true;

//       return matchesQuery && matchesTags && matchesAllergens && matchesDifficulty && matchesTime && matchesRatings;
//     });

//     setResults(filteredResults);
//     setSearchInfo(filteredResults.length > 0 ? `Search results for "${query}" with applied filters` : "No results found. Here are some recommendations you might like:");
//   };

//   const clearFilters = () => {
//     setTagsFilter([]);
//     setAllergensFilter([]);
//     setDifficultyLevel("");
//     setTimeFilter("");
//     setRatingsFilter("");
//     setResults([]);
//     setSearchInfo("Please search a recipe or choose an easy-to-cook meal below...");
//   };

//   const navigateRecipeDetails = (recipe) => {
//     navigate("/RecipeDetail", { state: { recipe } });
//   };

//   return (
//     <div className="homepage">
//       <Header />
//       <div className="content">
//         <aside className="filters">
//           <div className="filter-header">
//             <h3>Filters</h3>
//             <button className="clear-btn" onClick={clearFilters}>
//               Clear
//             </button>
//           </div>

//           <div className="filter-group">
//             <h4>Tags</h4>
//             {["Birthday", "Holidays", "Anniversaries", "Sports gatherings", "Social gatherings"].map((tag) => (
//               <label key={tag}>
//                 <input type="checkbox" value={tag} onChange={(e) => handleFilterChange(e, setTagsFilter)} checked={tagsFilter.includes(tag)} /> {tag}
//               </label>
//             ))}
//           </div>
//           <div className="filter-group">
//             <h4>Food allergens</h4>
//             <label>
//               <input
//                 type="checkbox"
//                 value="Ingredients"
//                 onChange={(e) => handleFilterChange(e, setAllergensFilter)}
//                 checked={allergensFilter.includes("Ingredients")}
//               />{" "}
//               Ingredients
//             </label>
//           </div>
//           <div className="filter-group">
//             <h4>Difficulty</h4>
//             {["Easy", "Medium", "Hard"].map((level) => (
//               <label key={level}>
//                 <input type="radio" name="difficulty" value={level} checked={difficultyLevel === level} onChange={(e) => setDifficultyLevel(e.target.value)} /> {level}
//               </label>
//             ))}
//           </div>
//           <div className="filter-group">
//             <h4>Time</h4>
//             {["< 15 minutes", "> 15 minutes"].map((timeOption) => (
//               <label key={timeOption}>
//                 <input type="radio" name="time" value={timeOption} checked={timeFilter === timeOption} onChange={(e) => setTimeFilter(e.target.value)} /> {timeOption}
//               </label>
//             ))}
//           </div>
//           <div className="filter-group">
//             <h4>Ratings</h4>
//             <label>
//               <input type="radio" name="ratings" value="Most Liked Recipe" checked={ratingsFilter === "Most Liked Recipe"} onChange={(e) => setRatingsFilter(e.target.value)} /> Most Liked Recipe
//             </label>
//           </div>
//         </aside>
//         <section className="recipes">
//           <p className="recipe-info">{searchInfo}</p>
//           <div className="recipes-grid">
//             {results.length > 0
//               ? results.map((result, index) => (
//                   <div key={index} className="recipe-item">
//                     <button className="clickable-area" onClick={() => navigateRecipeDetails(result)}>
//                       <div className="recipe-card"></div>
//                       <div className="recipe-name">{result.name}</div>
//                     </button>
//                   </div>
//                 ))
//               : trendingRecipes.map((recipe, index) => (
//                   <div key={index} className="recipe-item">
//                     <button className="clickable-area" onClick={() => navigateRecipeDetails(recipe)}>
//                       <div className="recipe-card"></div>
//                       <div className="recipe-name">{recipe.name}</div>
//                     </button>
//                   </div>
//                 ))}
//           </div>
//           {results.length === 0 && (
//             <>
//               <h3>Trending Recipes:</h3>
//               <div className="recipes-grid">
//                 {trendingRecipes.map((recipe, index) => (
//                   <div key={index} className="recipe-item">
//                     <button className="clickable-area" onClick={() => navigateRecipeDetails(recipe)}>
//                       <div className="recipe-card"></div>
//                       <div className="recipe-name">{recipe.name}</div>
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </>
//           )}
//         </section>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default HomeLoggedIn;
