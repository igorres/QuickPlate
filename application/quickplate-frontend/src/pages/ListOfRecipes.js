import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from "../components/Header"; // Importing Header
import Footer from "../components/Footer"; // Importing Footer
import Filters from "../components/Filters"; // Importing Filters component
import '../styles/ListOfRecipes.css';
import { searchOn, fetchImage } from "../services/api";
import { useSharedState } from '../context/SharedStateContext';
// import s from '../../../image-library/recipe-image/';



const RecipeItem = ({recipe, onViewClick }) => {//${recipe_id.jpg}
    // const imagePath = `../../../image-library/recipe-image/recipe_id.jpg`;
    const [imageSrc, setImageSrc] = useState(null);

    useEffect(() => {
        const fetchRecipeImage = async () => {
            try {
                const fetchedImage = await fetchImage(recipe.recipe_id);
                setImageSrc(fetchedImage);
            } catch (error) {
                console.log('Error fetching recipe image:', error)
            }
        
        };

        fetchRecipeImage();
    }, [recipe.recipe_id]);

    return (
        <div className="recipe-item">
            <div className="recipe-left">
                <div className="recipe-thumbnail">
                    {imageSrc 
                        ? (<img src={imageSrc} alt={recipe.recipe_name} />) 
                        : (<p>Image not available</p>)
                    }
                </div>
                <div className="recipe-details">
                    <h4> {recipe.recipe_name}</h4>
                    <p>{recipe.cookTime} | {recipe.difficulty_rating} | #LIKES: {recipe.likes}</p>
                </div>
            </div>
            <button className="view-button" onClick={onViewClick}>View</button>
        </div>
    );
};

const RecipeList = () => {
    const navigate = useNavigate();
    const [resultList, setResultList] = useState([
        // {recipe_id: 1, recipe_name: "Smashed Potato", tags: ["Birthday"], allergens: [], difficulty_rating: "Easy", cookTime: "< 15 minutes", likes: 10 },
        // {recipe_id: 2, recipe_name: "Smashed Potato", tags: ["Holidays"], allergens: ["Ingredients"], difficulty: "Medium", time: "> 15 minutes", rating: "Most Liked Recipe" },
        // {recipe_id: 3, recipe_name: "Smashed Potato", tags: ["Anniversaries"], allergens: [], difficulty: "Easy", time: "< 15 minutes", rating: "" },
    
      ]);
    const {searchValue, filterOption} = useSharedState();
    const [startIndex, setStartIndex] = useState(0);
    const [displayLoadMore, setDisplayLoadMore] = useState(true);
    // console.log(searchValue)
    // console.log(filterConditions)
    // const [recipes, setRecipes] = useState([]);
    // const [filters, setFilters] = useState({});

    const handleViewClick = () => {
        navigate('/RecipeDetail');
    };

    const navigateLoR = () => {
        navigate('/ListOfRecipes');
    };
    const reset = useCallback(() => {
        setStartIndex(0);
        setDisplayLoadMore(true);
    })
    const fetchData = useCallback(async () => {
        try {
            // Uncommit below codes
            const data = {query: searchValue, filters: filterOption}
            const result = await searchOn(data);
            if (result.length < 10) {
                setStartIndex(result.length);
                setDisplayLoadMore(false);
            } else {
                setStartIndex(result.length);
            }
            setResultList(result);
            console.log('this is start index: '+ startIndex);
        } catch (error) {
            console.log("Error in fetchData function:" + error)
        }
    })
    const fetchMoreData = async () => {
        try {
            const data = {query: searchValue, filters: filterOption, offset: startIndex};
            // const newRecipes = await searchOn(data); // Fetch more data
            const newRecipes = [
                {recipe_id: 1, recipe_name: "Smashed Potato", tags: ["Birthday"], allergens: [], difficulty_rating: "Easy", cookTime: "< 15 minutes", likes: 10 },
                {recipe_id: 2, recipe_name: "Smashed Potato", tags: ["Holidays"], allergens: ["Ingredients"], difficulty: "Medium", time: "> 15 minutes", rating: "Most Liked Recipe" },
                {recipe_id: 3, recipe_name: "Smashed Potato", tags: ["Anniversaries"], allergens: [], difficulty: "Easy", time: "< 15 minutes", rating: "" },
              ]
            if (newRecipes.length < 10) {
                setStartIndex(startIndex + newRecipes.length);
                // setDisplayLoadMore(false);
            } else {
                setStartIndex(startIndex + 10);
            }
            setResultList(prevRecipes => [...prevRecipes, ...newRecipes]); // Append to the existing list
            console.log('this is second or more start index: '+ startIndex);
        } catch (error) {
            console.log("Error fetching more data:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="recipe-list-page">

                <Header onSearch={fetchData} resetRecipeResultPage={reset}/>

            <div className="content">
                {/*filters={filters} setFilters={setFilters}*/}
                <Filters  onSearch={fetchData} resetRecipeResultPage={reset}/> {/* Using the existing Filters component */}

                <main className="recipe-results">
                    <h1>Recipe List Page</h1>
                    <h2>Recipe search results:</h2>
                    <div className="recipe-items">
                        {resultList.map((recipe, index) => (
                            <RecipeItem key={index} recipe={recipe} onViewClick={handleViewClick} />
                        ))}
                    </div>
                    {displayLoadMore && (<button className="load-more-button" onClick={fetchMoreData}>Load More</button>)}
                </main>
            </div>

            <Footer /> {/* Adding Footer Component */}
        </div>
    );
};

export default RecipeList;
