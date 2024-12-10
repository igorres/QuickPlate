// src/services/api.js
//const apiURL = process.env.REACT_APP_API_URL || "http://ec2-3-146-213-229.us-east-2.compute.amazonaws.com:5000";
const apiURL = "http://localhost:5000";

export const signUp = async (userData) => {
    try {
        const response = await fetch(`${apiURL}/signup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Sign up failed");
        }

        return await response.json();
    } catch (error) {
        throw new Error(error.message || "Something went wrong.");
    }
};

export const login = async (userData) => {
    try {
        const response = await fetch(`${apiURL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Login failed");
        }
        const data = await response.json();
        console.log("Login response: ", data);
        if(data.token) {
            sessionStorage.setItem("authToken", data.token);
        }

        if(data.userInfo) {
            sessionStorage.setItem("user", JSON.stringify(data.userInfo));
        } else{
            console.warn("userInfo missing from api");
        }

        return data;
    } catch (error) {
        console.error("Error in log in function API", error);
        throw error;
    }
};

// // Mock function to simulate sending password reset email
// export const sendPasswordResetEmail = async (email) => {
//   try {
//     // Simulating a successful API response with a delay
//     await new Promise((resolve) => setTimeout(resolve, 1000));  // Mock network delay
//     return { success: true, message: "Password reset email sent." }; // Simulated successful response
//   } catch (error) {
//     throw new Error("Failed to send password reset email.");
//   }
// };

// // Mock function to simulate updating password
// export const updatePassword = async (newPasswordData) => {
//   try {
//     // Simulating a successful API response with a delay
//     await new Promise((resolve) => setTimeout(resolve, 1000));  // Mock network delay
//     return { success: true, message: "Password updated successfully." };  // Simulated successful response
//   } catch (error) {
//     throw new Error("Failed to update password.");
//   }
// };


export const fetchUserProfile = async (token) => {
    try {
        const token = sessionStorage.getItem("authToken");

        const response = await fetch(`${apiURL}/profile`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Could not fetch user profile");
        }

        return await response.json();
    }catch (error) {
        throw new Error(error.message || "Unknown issue when fetching user profile");
    }
};


