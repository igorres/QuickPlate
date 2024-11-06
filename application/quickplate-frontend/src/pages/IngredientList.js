import React, { useState } from 'react';

const IngredientList = () => {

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
                ingredients.id === id ? {...ingredient, quantity: value} : ingredient
            )
        );
    };

    const addIngredient = () => {

        const newIngredient = { id: Date.now(), name: '', quantity: 1 };
        setIngredients([...ingredients, newIngredient]);
    };

    const handleNameChange = (id, value) => {

        setIngredients((prevIngredients) =>

            prevIngredients.map((ingredient) =>

                ingredient.id === id ? { ...ingredient, name: value} : ingredient
            )
        );
    };

    return (

        <div className="ingredient-list">
            <header className="header">
                <div className="logo">QuickPlate</div>
                <h2>List of Needed Ingredients</h2>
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

            <button onClick={addIngredient} className="add-more-button">Add more</button>

            <div className="action-buttons">
                <button className="cancel-button">Cancel</button>
                <button className="save-button">Save List</button>
            </div>

        </div>
    );
};

export default IngredientList;
















