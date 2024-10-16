const express = require('express');
const bodyParser = require('body-parser');
const db = require('../db'); 
const router = require('express').Router()

// const app = express();
const port = 3000; 

// app.use(bodyParser.json());

// Search API endpoint
router.get('/', (req, res) => {
    const { query } = req.body

    // if (!query) {
    //     return res.status(400).json({ message: 'Search query cannot be empty' })
    // }

    try {
        const results = db.searchRecipes(query)

        if (results.length <= 0) res.json([]) 
        res.json(results)

    } catch (error) {
        console.error('Error searching recipes:', error)
        res.status(500).json({ message: 'Error searching recipes' })
    }
});

module.exports = router