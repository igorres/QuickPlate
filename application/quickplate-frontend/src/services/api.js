
<<<<<<< HEAD
// // src/services/api.js
=======
//src/services/api.js
>>>>>>> f91004d44a60fcc810f9bec7e0bac3b44f86bff7

//const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";

// export const signUp = async (userData) => {
//   try {
//     const response = await fetch(`${apiUrl}/signup`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(userData),
//     });

//     if (!response.ok) {
//       const errorData = await response.json();
//       throw new Error(errorData.message || "Sign up failed");
//     }

//     return await response.json();
//   } catch (error) {
//     throw new Error(error.message || "Something went wrong.");
//   }
// };

// export const login = async (userData) => {
//   try {
//     const response = await fetch(`${apiUrl}/login`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(userData),
//     });

//     if (!response.ok) {
//       const errorData = await response.json();
//       throw new Error(errorData.message || "Login failed");
//     }


//     return await response.json();
//   } catch (error) {
//     throw new Error(error.message || "Something went wrong.");
//   }
// };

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

/*
export const fetchUserProfile = async (token) => {
    try {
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
        throw new Error(error.message || "Unkown issue when fetching user profile");
    }
};
*/


