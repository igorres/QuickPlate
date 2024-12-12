import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/AccessRestricted.css";


/* NEED TO CHANGE THIS PART */

const AccessRestricted = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [recommendedRecipes] = useState([
    "Recommended Recpe",
    "Bio",
    "",
    "Favorites",
  ]);  // State for appliance filters
  const [applianceFilter, setApplianceFilter] = useState([]);


  return (
    <div className="AccessRestricted">

      {/* Restricted Pop-Up */}
        <body className="restrictedForm">
            <Link to="/RecipeDetail">
                <button className="Leave">X</button>
            </Link>
            <h1>Limited Access</h1>
            <h2>To access this feature, please sign in or create an account</h2>

            <div className="Buttons">
                <Link to="/Login">
                    <button className="Login">Login</button>
                </Link>
                <Link to="/SignUp">
                    <button className="SignUp">Sign Up</button>
                </Link>
            </div>
        </body>
    </div>
  );
};

export default AccessRestricted;