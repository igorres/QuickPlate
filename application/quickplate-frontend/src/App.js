import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { SharedStateProvider } from "./context/SharedStateContext";

import SignUp from "./pages/SignUp";
import HomePage from "./pages/HomePage";
import HomeLoggedIn from "./pages/HomeLoggedIn";
import AccessRestricted from "./pages/AccessRestricted";
import ForgotPassword from "./pages/ForgotPassword";
import NewPassword from "./pages/NewPassword";
import IngredientList from "./pages/IngredientList";
import ListOfRecipes from "./pages/ListOfRecipes";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import RecipeDetail from "./pages/RecipeDetail";
import UploadRecipe from "./pages/UploadRecipe";

function App() {
  return (
    <AuthProvider>
      <SharedStateProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/Login" element={<Login />} />
          /*<Route path="/home-logged-in" element={<HomeLoggedIn />} />*/
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/newpassword" element={<NewPassword />} />
          <Route path="/Profile" element={<Profile />} />
          <Route path="/UploadRecipe" element={<UploadRecipe />} />
          <Route path="/RecipeDetail" element={<RecipeDetail />} />
          {/* <Route path="/AccessRestricted" element={<AccessRestricted />} /> */}
          <Route path="/AccessRestricted" element={<AccessRestricted />} />
          <Route path="/IngredientList" element={<IngredientList />} />
          <Route path="/ListOfRecipes" element={<ListOfRecipes />} />
        </Routes>
      </Router>
      </SharedStateProvider>
    </AuthProvider>
  );
}

export default App;
