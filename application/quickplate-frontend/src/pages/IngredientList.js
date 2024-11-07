import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const IngredientList = () => {
    const navigate = useNavigate();

    const initialIngredients = [ 
        { id: 1, name: 'Eggs', quantity: 2 }, 
        { id: 2, name: '16 oz Tomatoes', quantity: 1 }, 
        { id: 3, name: 'Onion', quantity: 1 }, 
        { id: 4, name: 'Scallions', quantity: 2 }, 
        { id: 5, name: 'Hot Salsa', quantity: 1 } 
    ];

    const [ingredients, setIngredients] = useState(initialIngredients);

    const handleQuantityChange = (id, value) => {

        setIngredients((prevIngredients) =>
            prevIngredients.map((ingredient) =>
                ingredient.id === id ? {...ingredient, quantity: value} : ingredient
            )
        );
    };

    const handleNameChange = (id, value) => {

        setIngredients((prevIngredients) =>

            prevIngredients.map((ingredient) =>

                ingredient.id === id ? { ...ingredient, name: value} : ingredient
            )
        );
    };

    const navigateHome = () => {

        navigate('/');
    };

    const navigateProfile = () => {

        navigate('/Profile');
    };

    return (

        <div className="ingredient-list">
            <header className="header">
                <div className="logo" /* onClick={navigateHome} style={{ cursor: *pointer* }} */>QuickPlate</div>
                <h2>List of Needed Ingredients</h2>
                <button  className="exit-button" /*style={{ position: *absolute*, top: *10px*, right: *10px*}}*/> x </button>
            </header>

            <div className="ingredients-table">
                {ingredients.map((ingredient) => ( 

                    <div key={ingredient.id} className="ingredient-row"> 
                    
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
                            value={ingredient.name}
                            onChange={(e) => handleNameChange(ingredient.id, e.target.value)}
                            className="ingredient-input"
                            placeholder="Item"
                        />

                    </div>
                ))}
                
            </div>

        </div>
    );
};

export default IngredientList;
















