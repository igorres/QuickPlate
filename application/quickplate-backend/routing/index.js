const express = require('express');
const router = express.Router();
const recipe = require('./recipe')
const user = require('./user')
const middleware = require('./middleware');

router.use(middleware);

router.use('/recipe', recipe) // web_url/api/recipe
router.use('/user', user)

module.exports = router