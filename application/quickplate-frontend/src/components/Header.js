import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Header.css";
import Logo from "../Images/Logo.jpg";
import {searchOn} from "../services/api"
import Filters from "../components/Filters";
import { useSharedState } from '../context/SharedStateContext';

const Header = ({ user, onLogout, onSearch, resetRecipeResultPage}) => {
  const [query, setQuery] = useState("");
  const {searchValue, setsearchValue} = useSharedState();
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const navigate = useNavigate();

  const loggedInUser = sessionStorage.getItem("user");
  if (loggedInUser) {
    user = JSON.parse(loggedInUser);
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    console.log("this is query: " + query)

    // if (onSearch) {
      // onSearch("inside the onSearch"+ query); // not sure what is this doing.
    setQuery(searchValue)
    // console.log(query)
    if(onSearch) {
      onSearch(); // this is a callback function for parent class
      if (resetRecipeResultPage) {
        resetRecipeResultPage();
      }
    }
    // }
    navigate("/ListOfRecipes"/*, {listOfRecipes : {results}}*/);
    // console.log("again");
  };

  const handleLogoClick = () => {
    setsearchValue('');
    navigate("/");
  };

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  const handleNavigate = (path) => {
    setDropdownVisible(false);
    navigate(path);
  };

  return (
    <header className="header">
      
      <div className="logo-container" onClick={handleLogoClick} style={{ cursor: "pointer" }}>
        <img src={Logo} alt="QuickPlate Logo" className="logo-image" />
      </div>

      <div className="search-bar">
        <form 
          onSubmit={
            handleSearch
          } 
          style={{ display: "flex", width: "100%" }}>
          <input
            type="text"
            placeholder="Search your next meal here..."
            value={searchValue}
            onChange={(e) => {setsearchValue(e.target.value)}}
            className="search-input"
          />
          <button type="submit" className="search-button">
            🔍
          </button>
        </form>
      </div>

      <div className="login-signup">
        {user ? (
          <div className="user-menu">
            <button onClick={toggleDropdown} className="user-name-btn">
              {user.firstName}
            </button>
            {dropdownVisible && (
              <div className="dropdown-menu">
                <button onClick={() => handleNavigate("/profile")} className="dropdown-item">
                  Profile
                </button>
                <button onClick={() => handleNavigate("/IngredientList")} className="dropdown-item">
                  Shopping List
                </button>
                <button onClick={onLogout} className="dropdown-item">
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link to="/login">
              <button className="login-btn">Login</button>
            </Link>
            <Link to="/signup">
              <button className="signup-btn">Sign Up</button>
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
