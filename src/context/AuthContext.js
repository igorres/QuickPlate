import React, { createContext, useState, useEffect } from "react"
import { fetchUserProfile } from "../services/api"

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(sessionStorage.getItem("authToken")); //might need to change this to sessionStorage, more protection
    //and with sessionStorage, the token lasts only while the tab or browser is active.

    useEffect(() => {
        const getUserProfile = async () => {
            if (!token) return;

            try {
                const userProfile = await fetchUserProfile(token);
                setUser(userProfile);
            }   catch (error){
                console.error("Error fetching user profile:", error);
                setUser(null);
            }
        };

        getUserProfile();
    }, [token]);

    const login = (token, userData) => {
        sessionStorage.setItem("authToken", token);
        setToken(token);
        setUser(userData);
    };

    const logout = () => {
        sessionStorage.removeItem("authToken");
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value = {{ user, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return React.useContext(AuthContext);
};