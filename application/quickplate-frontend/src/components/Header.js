import "../styles/Header.css";
import { Link, useNavigate } from "react-router-dom";

import React from 'react';

const Header = () => {
    return (
        <header className="header">
            <Link to="/" className="logo">
                <h1>QuickPlate</h1>
            </Link>
        </header>
    );
};

export default Header;
