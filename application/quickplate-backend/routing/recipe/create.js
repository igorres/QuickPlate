const {Recipe} = require('../../modules/Recipe')

module.exports = (req, res) => {
    const user = req.query;
    const data = req.body;
    console.log(data)
    if (!user || ! data) {
        res.status(400).json( {error: "Please log in first!"});
        return;
    }

    // Recipe.create(data)

    res.status(200).json("Your recipe have create!")
}