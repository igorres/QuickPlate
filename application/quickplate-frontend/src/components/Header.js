import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Header.css";
import Logo from "../Images/Logo.jpg";
import {searchOn} from "../services/api"
import Filters from "../components/Filters";

const Header = ({ user, onLogout, onSearch }) => {
  const [query, setQuery] = useState("");
  // const [filters, setFilters] = useState({});
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const navigate = useNavigate();

  const loggedInUser = sessionStorage.getItem("user");
  if (loggedInUser) {
    user = JSON.parse(loggedInUser);
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    // if (onSearch) {
    //   onSearch(query); // not sure what is this doing.
    //   // const options = sessionStorage.getItem("fliterOptions");
    //   const searchParams = { query, ...filters };
    //   const results = await searchOn(searchParams);
     
    //   console.log("Search Results:", results);
    //   // const res = await searchOn({query: query, filterOptions: Filters.set});
    //   // console.log(res)
    // // }
    navigate("/ListOfRecipes"/*, {listOfRecipes : {results}}*/);
  };

  const handleLogoClick = () => {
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
        <form onSubmit={handleSearch} style={{ display: "flex", width: "100%" }}>
          <input
            type="text"
            placeholder="Search your next meal here..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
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
              {user.name}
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
