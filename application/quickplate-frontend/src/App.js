import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SignUp from "./pages/SignUp";
import HomePage from "./pages/HomePage";
import AccessRestricted from "./pages/AccessRestricted";
import ForgotPassowrd from "./pages/ForgotPassowrd";
import IngredientList from "./pages/IngredientList";
import ListOfRecipes from "./pages/ListOfRecipes";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import RecipeDetail from "./pages/RecipeDetail";
import UploadRecipe from "./pages/UploadRecipe";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/ForgotPassowrd" element={<ForgotPassowrd />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/UploadRecipe" element={<UploadRecipe />} />
        <Route path="/RecipeDetail" element={<RecipeDetail />} />
        <Route path="/AccessRestricted" element={<AccessRestricted />} />
        <Route path="/IngredientList" element={<IngredientList />} />
        <Route path="/ListOfRecipes" element={<ListOfRecipes />} />
      </Routes>
    </Router>
  );
}

export default App;
