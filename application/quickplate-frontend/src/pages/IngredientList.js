import React, {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/IngredientList.css";

const IngredientList = () => {
    const navigate = useNavigate();

    const initialIngredients = [ 
        { id: 1, name: 'Eggs', quantity: 2 }, 
        { id: 2, name: '16 oz Tomatoes', quantity: 1 }, 
        { id: 3, name: 'Onion', quantity: 1 }, 
        { id: 4, name: 'Scallions', quantity: 2 }, 
        { id: 5, name: 'Hot Salsa', quantity: 1 } 
    ];

    const [ingredients, setIngredients] = useState([]);

    useEffect(() => {
        const savedList = localStorage.getItem("shoppingList");
        if(savedList){
            setIngredients(JSON.parse(savedList));
        }
    }, []);

    const handleQuantityChange = (id, value) => {
        setIngredients((prevIngredients) =>
            prevIngredients.map((ingredient) =>
                ingredient.id === id ? {...ingredient, quantity: value} : ingredient
            )
        );
    };

    const handleInputChange = (id, field, value) => {
        const updatedIngredients = ingredients.map((ingredient) => {
            if(ingredient.id === id) {
                return { ...ingredient, [field]: value };
            }
            return ingredient;
        });
        setIngredients(updatedIngredients);
        localStorage.setItem("shoppingList", JSON.stringify(updatedIngredients));
    }

    const addIngredient = () => {
        const newIngredient = {
            id: Date.now(),
            item: "",
            quantity: 1,
        };
        setIngredients((prevIngredient) => [...prevIngredient, newIngredient]);
    };

    const removeIngredient = (id) => {
        const updatedList = ingredients.filter((ingredient) => ingredient.id !== id);
        setIngredients(updatedList);
        localStorage.setItem("shoppingList", JSON.stringify(updatedList));
    };

    const clearAll = () => {
        setIngredients([]);
        localStorage.clear();
    }

    const navigateHome = () => {

        navigate('/');
    };

    const navigateProfile = () => {

        navigate('/Profile');
    };

    return (
        <div className="ingredient-list">
                  {/* Replacing header with custom Header component */}
      <Header />
            <div className="ingredients-table">
                {ingredients.map((ingredient,index) => (

                    <div key={index} className="ingredient-row">
                    
                        <select
                            value={ingredient.quantity}
                            onChange={(e) => handleQuantityChange(ingredient.id, Number(e.target.value))}
                            className="quantity-select"
                        >
                            {[1,2,3,4,5].map((num) => ( 
                                <option key={num} value={num}>{num}</option>
                            ))}
                        </select>

                        <input 
                            type="text"
                            value={ingredient.item}
                            onChange={(e) => handleInputChange(ingredient.id, "item", e.target.value)}
                            className="ingredient-input"

                        />

                        <button onClick={() => removeIngredient(ingredient.id)}
                                className="remove-ingredient-button">
                            Remove
                        </button>

                    </div>
                ))}

                <button onClick={addIngredient} className="add-ingredient-button">
                    Add Ingredient
                </button>
                <button onClick={clearAll} className="clear-all-button">
                    Clear All
                </button>
                
            </div>
            <Footer />
        </div>
    );
};

export default IngredientList;
