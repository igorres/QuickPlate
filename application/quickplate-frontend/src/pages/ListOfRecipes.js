import React from 'react';

const FilterSection = () => {

    return (

        <aside className="filter-section">
            <h3>Filters</h3>
            <button className="clear-filters">Clear</button>
            <div className="filter-group">
                <h4>Tags</h4>
                <label><input type="checkbox" /> Birthday</label>
                <label><input type="checkbox" /> Holidays</label>
                <label><input type="checkbox" /> Anniversaries</label>
                <label><input type="checkbox" /> Sports Gatherings</label>
                <label><input type="checkbox" /> Social Gatherings</label>
            </div>

            <div className="filter-group"> 
                <h4>Food Allergens</h4>
                <label><input type="checkbox" /> Ingredients</label>
            </div>

            <div className="filter-group">
                <h4>Difficulty</h4>
                <label><input type="checkbox" /> Easy</label>
                <label><input type="checkbox" /> Medium</label>
                <label><input type="checkbox" /> Hard</label>
            </div>

            <div className="filter-group"> 
                <h4>Ratings</h4>
                <label><input type="checkbox" /> High to Low</label>
                <label><input type="checkbox" /> Low to High</label>
            </div>

        </aside>
    );
};

const RecipeItem = () => {

    return (
        <div className="recipe-item"> 
            <div className="recipe-thumbnail">[Image]</div>
            <div className="recipe-details">
                <h4> Recipe Name</h4>
                <p>Prep Time | Difficulty | Likes</p>
                <button className="view-button">View</button>
            </div>
        </div>
    );
};

const RecipeList = () => {

    return (

        <div className="recipe-list-page">
            <header className="header">
                <div className="logo">Quickplate</div>
                <input type="text" placeholder="Search your next meal here..." className="search-bar" />
                <button className="login-button">Login</button>
                <button className="signup-button">Sign up</button>
            </header>

            <div className="content">
                <FilterSection />

                <main className="recipe-results">
                   <h1>Recipe List Page</h1>
                    <h2>Recipe search results:</h2>
                    <div className="recipe-items">
                        {[...Array(7)].map((_, index) => (
                            <RecipeItem key={index} />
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












