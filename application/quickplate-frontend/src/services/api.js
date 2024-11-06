// src/services/api.js

const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";

export const signUp = async (userData) => {
  try {
    const response = await fetch(`${apiUrl}/signup`, {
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
    const response = await fetch(`${apiUrl}/login`, {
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

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Something went wrong.");
  }
};

// Function to send password reset email
export const sendPasswordResetEmail = async (email) => {
  try {
    const response = await fetch(`${apiUrl}/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }), // Send email in the request body
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to send password reset email");
    }

    return await response.json(); // Return response if successful
  } catch (error) {
    throw new Error(error.message || "Something went wrong while sending the reset email.");
  }
};


// Function to update password
export const updatePassword = async (newPassword, token) => {
  try {
    const response = await fetch(`${apiUrl}/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ newPassword, token }), // Send new password and token
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to update password");
    }

    return await response.json(); // Return response if successful
  } catch (error) {
    throw new Error(error.message || "Something went wrong while updating the password.");
  }
};
