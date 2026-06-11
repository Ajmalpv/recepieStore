const mongoose = require('mongoose')

const downloadrecipeSchema = new mongoose.Schema({
    recipeId: {
        type: String,
        required: true
    },
    recipeName: {
        type: String,
        required: true
    },
    recipeCuisine: {
        type: String,
        required: true
    },
    count: {
        type: Number,
        required: true
    }

})

const downloadRecipe = mongoose.model("downloadRecipe", downloadrecipeSchema)
module.exports = downloadRecipe