const mongoose = require('mongoose')

const userdownloadrecipeSchema = new mongoose.Schema({
    recipeId: {
        type: String,
        required: true
    },
    recipeName: {
        type: String,
        required: true
    },
    recipeImage: {
        type: String,
        required: true
    },
    userId: {
        type: String,
        required: true
    }

})

const userdownloadRecipe = mongoose.model("userdownloadRecipe", userdownloadrecipeSchema)
module.exports = userdownloadRecipe