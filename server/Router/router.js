const express = require('express')

const router = express.Router()
const testimonialsController = require('../Controller/textimonialController')
const recipeController = require('../Controller/recipesController')
const userController = require('../Controller/userController')
const jwtMiddleware = require("../middleware/jwtMiddleware")

//----------------------- add -feedback-----------------------------------------
router.post('/addfeedback', testimonialsController.AddtestimonialController)
// ----------------------------------------------------------------

// -----------------------get all recipes-----------------------------
router.get('/allrecipes', recipeController.getAllrecipeController)
// -------------------------------------------------------------------------

// --------------------------register-------------------------------------
router.post('/register', userController.registerController)
// --------------------------------------------------------------------

// ------------------------login-----------------------
router.post('/login', userController.loginController)
// ---------------------------------------------------

//----------------- get the recipe by id---------------------
router.get('/view-recipes/:id', jwtMiddleware, recipeController.getrecipeByIdController)
// --------------------------------------------------------------------

// --------------------related cuisne---------------
router.get('/related-recipe', jwtMiddleware, recipeController.getRelateRecipeController)
// ------------------------------------------------------------------------

// --------------------savedRecipe------------------------------------------
router.post('/saved-recipe/:id', jwtMiddleware, recipeController.saveRecipeController)
// -----------------------------------------------------------------------------------
router.get('/get-saved-recipe', jwtMiddleware, recipeController.getsaveRecipeController)

// ---------------------------------delete-savedrecipe--------------------------------
router.delete('/delete-saverecipe/:id', jwtMiddleware, recipeController.deletesaveRecipeController)

// --------------------------download recipe---------------------------------------------------------
router.post('/download-recipe/:id', jwtMiddleware, recipeController.dowmloadRecipeController)

// ------------------------get dowmload 
router.get('/get-download-recipe', jwtMiddleware, recipeController.getDownloadRecipeController)
// -----------------------------------------------------------------------------

// -------------------------user profile updation-----------------------------------------
router.put('/user-profile', jwtMiddleware, userController.profileUpdateController)

// -------------get all user in admin section---------------------------------
router.get('/getall-users', jwtMiddleware, userController.getAllUserController)

// ----------------get all download in admin---------

router.get('/getAll-download-recipe', jwtMiddleware, recipeController.getallDownloadRecipeController)

// get feedback in admin
router.get('/getAll-feedback', jwtMiddleware, testimonialsController.getAlltestimonialController)
// ------------------------------------------------------------------------------------------

// ---------------------status upadaion at admin---------------------------------------------------------------------
router.get('/status-updated/:id', jwtMiddleware, testimonialsController.statusUpdateController)

// -----------------------------------------------------------------------------------------
router.get('/get-statusAppoved', testimonialsController.getApprovedController)


// ---------------------------new recipe adding at admin-------------------------------------
router.post('/add-newRecipe', jwtMiddleware, recipeController.addRecipeByAdminController)

// edit
router.put('/edit-Recipe/:id', jwtMiddleware, recipeController.EditRecipeByAdminController)
// delete
router.delete('/delete-Recipe/:id', jwtMiddleware, recipeController.deleteRecipeByAdminController)


module.exports = router