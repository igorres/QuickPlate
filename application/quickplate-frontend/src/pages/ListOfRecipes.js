import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from "../components/Header"; // Importing Header
import Footer from "../components/Footer"; // Importing Footer
import Filters from "../components/Filters"; // Importing Filters component
import '../styles/ListOfRecipes.css';
import { searchOn } from "../services/api";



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
    const [recipes, setRecipes] = useState([]);
    const [filters, setFilters] = useState({});

    const fetchData = async () => {
        // setLoading(true);
        try {
            const response = await searchOn(filters); // Assuming you pass filters here to search
            setRecipes(response);
        } catch (error) {
            console.error("Error fetching recipes:", error);
        }
        // setLoading(false);
    };
    useEffect(() => {
        fetchData(); // Fetch data on initial load or when filters change
    }, [filters]);

    const handleViewClick = () => {
        navigate('/RecipeDetail');
    };

    const navigateLoR = () => {
        navigate('/ListOfRecipes');
    };

    return (
        <div className="recipe-list-page">

                <Header />

            <div className="content">
                <Filters filters={filters} setFilters={setFilters}/> {/* Using the existing Filters component */}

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
