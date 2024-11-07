import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ListOfRecipes.css';

const FilterSection = ({ onClearFilters }) => {

    const [selectedTags, setSelectedTags] = useState({
        Birthday: false,
        Holidays: false,
        Anniversaries: false,
        SportsGatherings: false,
        SocialGatherings: false,
    });

    const [selectedDifficulty, setSelectedDifficulty] = useState({
        Easy: false,
        Medium: false,
        Hard: false,
    });

    const [selectedRatings, setSelectedRatings] = useState({
        HighToLow: false,
        LowToHigh: false,
    });

    const [selectedTime, setSelectedTime] = useState(null); 

    
    const clearFilters = () => {
        setSelectedTags({
            Birthday: false,
            Holidays: false,
            Anniversaries: false,
            SportsGatherings: false,
            SocialGatherings: false,
        });
        setSelectedDifficulty({
            Easy: false,
            Medium: false,
            Hard: false,
        });
        setSelectedRatings({
            HighToLow: false,
            LowToHigh: false,
        });
        setSelectedTime(null);
        if (onClearFilters) onClearFilters();
    }; 

    return (
        <aside className="filter-section">
            <h3>Filters</h3>
            <button className="clear-filters" onClick={clearFilters}>Clear</button>

            <div className="filter-group">
                <h4>Tags</h4>
                {Object.keys(selectedTags).map((tag) => (
                    <label key={tag}>
                        <input
                            type="checkbox"
                            checked={selectedTags[tag]}
                            onChange={() =>
                                setSelectedTags((prevTags) => ({
                                    ...prevTags,
                                    [tag]: !prevTags[tag],
                                }))
                            }
                        />
                        {tag}
                    </label>
                ))}
            </div>

            <div className="filter-group">
                <h4>Difficulty</h4>
                {Object.keys(selectedDifficulty).map((level) => (
                    <label key={level}>
                        <input
                            type="checkbox"
                            checked={selectedDifficulty[level]}
                            onChange={() =>
                                setSelectedDifficulty((prevDifficulty) => ({
                                    ...prevDifficulty,
                                    [level]: !prevDifficulty[level],
                                }))
                            }
                        />
                        {level}
                    </label>
                ))}
            </div>

            <div className="filter-group">
                <h4>Ratings</h4>
                {Object.keys(selectedRatings).map((rating) => (
                    <label key={rating}>
                        <input
                            type="checkbox"
                            checked={selectedRatings[rating]}
                            onChange={() =>
                                setSelectedRatings((prevRatings) => ({
                                    ...prevRatings,
                                    [rating]: !prevRatings[rating],
                                }))
                            }
                        />
                        {rating.replace(/([A-Z])/g, ' $1').trim()} {}
                    </label>
                ))}
            </div>

            <div className="filter-group">
                <h4>Time</h4>
                <label>
                    <input
                        type="radio"
                        name="time"
                        value="<15"
                        checked={selectedTime === "<15"}
                        onChange={() => setSelectedTime("<15")}
                    />
                    &lt; 15 minutes
                </label>
                <label>
                    <input
                        type="radio"
                        name="time"
                        value=">15"
                        checked={selectedTime === ">15"}
                        onChange={() => setSelectedTime(">15")}
                    />
                    &gt; 15 minutes
                </label>
            </div>
        </aside>
    );
};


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

    const handleViewClick = () => {

        navigate('/RecipeDetail');
    };

    const handleLoginClick = () => {

        navigate('/Login');
    };

    const handleSignUpClick = () => {

        navigate('/SignUp');
    };

    const handleLogoClick = () => {

        navigate('/');
    };

    const navigateLoR = () => {

        navigate('/ListOfRecipes');
    }; 

    return (

        <div className="recipe-list-page">
            <header className="header">
                <div className="logo" onClick={handleLogoClick}>Quickplate</div>
                <div>
                    <input type="text" placeholder="Search your next meal here..." className="search-bar" />
                    <button onClick={navigateLoR} className="search-button">
                	    🔍
       	            </button>
                </div>
                <button className="login-button" onClick={handleLoginClick}>Login</button>
                <button className="signup-button" onClick={handleSignUpClick}>Sign up</button>
            </header>

            <div className="content">
                <FilterSection />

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

            <footer className="footer">
                <a href="#">About Us</a>
                <a href="#">Terms and Conditions</a>
                <a href="#">Privacy Policy</a>
            </footer>
        </div>
    );
};

export default RecipeList;












