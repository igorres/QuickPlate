import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from "../components/Header"; // Importing Header
import Footer from "../components/Footer"; // Importing Footer
import Filters from "../components/Filters"; // Importing Filters component
import '../styles/ListOfRecipes.css';
import { searchOn } from "../services/api";
import { useSharedState } from '../context/SharedStateContext';



const RecipeItem = ({ onViewClick }) => {
    return (
        <div className="recipe-item">
            <div className="recipe-left">
                <div className="recipe-thumbnail">[Image]</div>
                <div className="recipe-details">
                    <h4> Recipe Name</h4>
                    <p>Prep Time | Difficulty | Likes</p>
                </div>
            </div>
            <button className="view-button" onClick={onViewClick}>View</button>
        </div>
    );
};

const RecipeList = () => {
    const navigate = useNavigate();
    const [resultList, setResultList] = useState([]);
    const {searchValue, filterOption} = useSharedState();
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
    const fetchData = useCallback(async () => {
        try {
            const data = {query: searchValue, filters: filterOption}
            const result = await searchOn(data);
            setResultList(result);
            console.log('check resultList:' + resultList)
        } catch (error) {
            console.log("Error in creating query parameters:" + error)
        }
        console.log("pass fetch")
    })

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="recipe-list-page">

                <Header onSearch={fetchData}/>

            <div className="content">
                {/*filters={filters} setFilters={setFilters}*/}
                <Filters  onSearch={fetchData}/> {/* Using the existing Filters component */}

                <main className="recipe-results">
                    <h1>Recipe List Page</h1>
                    <h2>Recipe search results:</h2>
                    <div className="recipe-items">
                        {[...Array(7)].map((_, index) => (
                            <RecipeItem key={index} onViewClick={handleViewClick} />
                        ))}
                    </div>
                    <button className="load-more-button">Load More</button>
                </main>
            </div>

            <Footer /> {/* Adding Footer Component */}
        </div>
    );
};

export default RecipeList;
