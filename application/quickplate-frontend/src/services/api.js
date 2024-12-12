// src/services/api.js
const apiURL = process.env.REACT_APP_API_URL || "http://ec2-3-146-213-229.us-east-2.compute.amazonaws.com:5000";
// const apiURL = "http://localhost:5000";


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

        return data;
    } catch (error) {
        console.error("Error in log in function API", error);
        throw error;
    }
};


// STILL WORKING ON THIS FOR UPLOAD
export const uploadRecipe = async (recipeData) => {
  try{

    // `${apiURL}/UploadRecipe`

    const response = await fetch(`${apiURL}/UploadRecipe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(recipeData),
    });

    if(!response.ok){
      const errorData = await response.json();
      throw new Error(errorData.message || "Recipe upload failed");
    }

    return await response.json();
  }catch (error){
    console.error("Error in uploadRecipe:", error);
    throw error;  // Re-throw the error to handle it elsewhere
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

export const fetchUserProfile = async (token, res) => {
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

// export const fetchUserInfo = async (token) => {
//   try{
//     const response = await fetch();
//   } catch{

//   }
// };

export const searchOn = async (queryOptions) => {
  // console.log("enter ferch function Data:");
  // console.log(queryOptions);
  // console.log(queryOptions.query)
  // console.log(queryOptions.filters)
  try {
    let parameters = new URLSearchParams();
    if (queryOptions.query) {
      parameters.append("query", queryOptions.query)
    }
    if(queryOptions.filters) {
      Object.entries(queryOptions.filters).forEach(([key, value]) => {
        // console.log(key)
        if (value.length > 0) {
          if (Array.isArray(value)) {
            parameters.append(key, value.join(",")); 
          } else {
            parameters.append(key, value); 
          }
        }
      })
    }
    if (queryOptions.offset) {
      parameters.append("offset", queryOptions.offset)
    } else {
      parameters.append("offset", 0)
    }
    // console.log(`This param: ${parameters}`)
    // return "successful";
    const response = await fetch(`${apiURL}/search?${parameters.toString()}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "search failed");
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Error! Search went into unknow error.");
  }
};

// TODO: display 8 recipes for recommendation
// If we have time, implement the new algorithm.
export const getRecommendedRecipes = async () => {
  try {
    const response = await fetch(`${apiURL}/recommendedRecipes`, {
      method: "GET",
      headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Could not fetch recommended recipes");
    }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    throw new Error(error.message || "Unkown issue when fetching recommended recipes");
  }
};

// If we have time, implement the new algorithm.
// display 8 recipes
// export const getTrendingRecipes = async () => {
//   try {
//     const response = await fetch(`${apiURL}/tendingRecipes`, {
//       method: "GET",
//       headers: {
//           "Content-Type": "application/json",
//           // Authorization: `Bearer ${token}`,
//       },
//     });

//     if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || "Could not fetch recommended recipes");
//     }

//     const data = await response.json();
//     console.log(data);
//     return data;
//   } catch (error) {
//     throw new Error(error.message || "Unkown issue when fetching recommended recipes");
//   }
// };

export const fetchImage = async (recipeID) => {
  // const recipeID = 999999
  try {
    let parameters = new URLSearchParams();
    parameters.append("recipe_id", recipeID)
    // console.log(recipeID)
    const response = await fetch(`${apiURL}/image?${parameters}`, {
        method: 'GET',
        headers: {
          "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.statusText}`);
    }

    const imageBlob = await response.blob();
    const imageObjectURL = URL.createObjectURL(imageBlob);
    return imageObjectURL;
  } catch (error) {
      console.error("Error fetching image:", error);
      return null; 
  }
};

export const recipeDetails = async (recipeID) => {
  try {
    let parameters = new URLSearchParams();
    parameters.append("recipe_id", recipeID);
    const response = await fetch(`${apiURL}/recipeDetails?${parameters}`, {
      method: 'GET',
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch recipe: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.log("Error fetching recipe: ", error);
    return null;
  }
};
