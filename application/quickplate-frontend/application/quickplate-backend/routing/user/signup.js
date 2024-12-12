const {User} = require('../../modules/User');
const express = require('express');

module.exports = (req, res) => {
    // const user = req.query;
    const data = req.body;
    console.log(data)
    if (!data) {
        res.status(400).json( {error: "Please filled out your information!"});
        return;
    }

    // Recipe.create(data)

    res.status(200).json("Your recipe have create!")
}