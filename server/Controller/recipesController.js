const recipes = require('../Models/recipesModel')
const savedRecipes = require('../Models/savedRecipeModel')
const userdownloadRecipe = require('../Models/userDownloadRecipe')
const downloadRecipe = require('../Models/downloadrecipeModel')


exports.getAllrecipeController = async (req, res) => {
    console.log("inside getAllrecipeController");


    try {
        const exitingRecipe = await recipes.find()
        res.status(200).json(exitingRecipe)
    }
    catch (err) {
        res.status(500).json(err)

    }

}

// viwe recipes
exports.getrecipeByIdController = async (req, res) => {
    console.log("inside getrecipeByIdController");
    const { id } = req.params


    try {
        const RecipeId = await recipes.findById({ _id: id })
        res.status(200).json(RecipeId)
    }
    catch (err) {
        res.status(500).json(err)

    }

}


// get related recipes by cuine

exports.getRelateRecipeController = async (req, res) => {
    console.log("inise getRelateRecipeController ");

    const cuisine = req.query.cuisine
    console.log('Cuisine received:', req.query.cuisine);


    try {
        const RelatedRecipe = await recipes.find({ cuisine })
        res.status(200).json(RelatedRecipe)
    }
    catch (err) {
        res.status(500).json(err)

    }


}



exports.saveRecipeController = async (req, res) => {
    console.log("inise saveRecipeController ");

    const { id } = req.params
    const { name, image } = req.body
    const userId = req.userId

    try {
        const exitingRecipe = await savedRecipes.findOne({ recipeId: id, userId })
        if (exitingRecipe) {
            res.status(409).json(" Recipe Alreday in your controller ")

        }
        else {
            const newRecipe = new savedRecipes({ recipeId: id, name, image, userId })
            await newRecipe.save()
            res.status(200).json(newRecipe)

        }
    }
    catch (err) {
        res.status(500).json(err)

    }


}



exports.getsaveRecipeController = async (req, res) => {
    console.log("inise getsaveRecipeController ");

    const userId = req.userId

    try {
        const RecipeList = await savedRecipes.find({ userId })

        res.status(200).json(RecipeList)

    }

    catch (err) {
        res.status(500).json(err)

    }


}


// delete savedRecipe
exports.deletesaveRecipeController = async (req, res) => {
    console.log("inise deletesaveRecipeController ");

    const { id } = req.params

    try {
        const deleteRecipe = await savedRecipes.findByIdAndDelete({ _id: id })

        res.status(200).json(deleteRecipe)

    }

    catch (err) {
        res.status(500).json(err)

    }


}



// download recipe

exports.dowmloadRecipeController = async (req, res) => {
    console.log("inise dowmloadRecipeController ");

    const { id } = req.params
    const { name, cuisine, image } = req.body
    const userId = req.userId

    try {
        const exitingUserDownload = await userdownloadRecipe.findOne({ recipeId: id, userId })
        // check if data exits in model
        const exitingdownload = await downloadRecipe.findOne({ recipeId: id })

        if (!exitingUserDownload) {
            const newUserDownload = new userdownloadRecipe({ recipeId: id, recipeName: name, recipeImage: image, userId })
            await newUserDownload.save()
        }
        if (exitingdownload) {
            exitingdownload.count++
            await exitingdownload.save()
            res.status(200).json(exitingdownload)

        }
        else {
            const newdownload = new downloadRecipe({ recipeId: id, recipeName: name, recipeCuisine: cuisine, count: 1 })
            await newdownload.save()
            res.status(200).json(newdownload)

        }


    }

    catch (err) {
        res.status(500).json(err)

    }


}

// 

exports.getDownloadRecipeController = async (req, res) => {
    console.log("inise getDownloadRecipeController ");
    const userId = req.userId


    try {
        const getdownloadRecipe = await userdownloadRecipe.find({ userId })

        res.status(200).json(getdownloadRecipe)

    }

    catch (err) {
        res.status(500).json(err)

    }


}

// get download for admin
exports.getallDownloadRecipeController = async (req, res) => {
    console.log("inise getallDownloadRecipeController ");


    try {
        const getAlldownloadRecipe = await downloadRecipe.find()

        res.status(200).json(getAlldownloadRecipe)
    }
    catch (err) {
        res.status(500).json(err)

    }
}


// recipes add by admin
exports.addRecipeByAdminController = async (req, res) => {
    console.log("inside addRecipeByAdminController ");
    const { name, instructions, ingredients, prepTimeMinutes, cookTimeMinutes,
        servings, difficulty, cuisine, caloriesPerServing, image, mealType } = req.body

    try {
        const exitingRecipe = await recipes.findOne({ name })
        if (exitingRecipe) {
            res.status(409).json("recipe alreday exits in your collection")
        }
        else {
            const newRecipe = new recipes({
                name, instructions, ingredients, prepTimeMinutes, cookTimeMinutes,
                servings, difficulty, cuisine, caloriesPerServing, image, mealType
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }
    catch (err) {
        res.status(500).json(err)

    }

}


// edit recipe

exports.EditRecipeByAdminController = async (req, res) => {
    console.log("inside addRecipeByAdminController ");
    const { name, instructions, ingredients, prepTimeMinutes, cookTimeMinutes,
        servings, difficulty, cuisine, caloriesPerServing, image, mealType } = req.body
        const{id}=req.params

    try {
        const exitingRecipe = await recipes.findByIdAndUpdate({ _id:id },{name, instructions, ingredients, prepTimeMinutes, cookTimeMinutes,
        servings, difficulty, cuisine, caloriesPerServing, image, mealType },{new:true})
        

      
            res.status(200).json(exitingRecipe)
        
    }
    catch (err) {
        res.status(500).json(err)

    }

}

exports.deleteRecipeByAdminController = async (req, res) => {
    console.log("inside deleteRecipeByAdminController ");
   
        const{id}=req.params

    try {
        const exitingRecipe = await recipes.findByIdAndDelete({ _id:id })
           res.status(200).json(exitingRecipe)
        
    }
    catch (err) {
        res.status(500).json(err)

    }

}