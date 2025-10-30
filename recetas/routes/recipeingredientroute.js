
const express = require('express');
const router = express.Router();
const RecipeIngredientController = require('../controllers/recipeingredientcontroller');
const { validatorRecipeIngredientCreate, validatorRecipeIngredientUpdate } = require('../validators/recipeingredientvalidator');

/**
 * @swagger
 * tags:
 *   name: Recipe Ingredients
 *   description: API for managing ingredients within recipes
 */

/**
 * @swagger
 * /receta_ingredientes:
 *   get:
 *     summary: Retrieve a list of recipe ingredients
 *     tags: [Recipe Ingredients]
 *     responses:
 *       200:
 *         description: A list of recipe ingredients.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/RecipeIngredient'
 *   post:
 *     summary: Add a new ingredient to a recipe
 *     tags: [Recipe Ingredients]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RecipeIngredientCreate'
 *     responses:
 *       201:
 *         description: The created recipe ingredient.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RecipeIngredient'
 *       400:
 *         description: Invalid input
 */
router.get('/', RecipeIngredientController.get);
router.post('/', validatorRecipeIngredientCreate, RecipeIngredientController.create);

/**
 * @swagger
 * /receta_ingredientes/{id}:
 *   get:
 *     summary: Retrieve a single recipe ingredient by ID
 *     tags: [Recipe Ingredients]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The recipe ingredient ID
 *     responses:
 *       200:
 *         description: A single recipe ingredient.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RecipeIngredient'
 *       404:
 *         description: Recipe ingredient not found
 *   put:
 *     summary: Update a recipe ingredient by ID
 *     tags: [Recipe Ingredients]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The recipe ingredient ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RecipeIngredientUpdate'
 *     responses:
 *       200:
 *         description: The updated recipe ingredient.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RecipeIngredient'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Recipe ingredient not found
 *   delete:
 *     summary: Delete a recipe ingredient by ID
 *     tags: [Recipe Ingredients]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The recipe ingredient ID
 *     responses:
 *       204:
 *         description: Recipe ingredient successfully deleted
 *       404:
 *         description: Recipe ingredient not found
 */
router.get('/:id', RecipeIngredientController.getById);
router.put('/:id', validatorRecipeIngredientUpdate, RecipeIngredientController.update);
router.delete('/:id', RecipeIngredientController.destroy);

/**
 * @swagger
 * components:
 *   schemas:
 *     RecipeIngredient:
 *       type: object
 *       required:
 *         - recipe_id
 *         - ingredient_name
 *         - quantity
 *         - unit
 *       properties:
 *         recipe_ingredient_id:
 *           type: integer
 *           description: The auto-generated ID of the recipe ingredient.
 *         recipe_id:
 *           type: integer
 *           description: The ID of the recipe this ingredient belongs to.
 *         ingredient_name:
 *           type: string
 *           description: The name of the ingredient.
 *         quantity:
 *           type: string
 *           description: The quantity of the ingredient.
 *         unit:
 *           type: string
 *           description: The unit of measurement for the ingredient.
 *       example:
 *         recipe_ingredient_id: 1
 *         recipe_id: 1
 *         ingredient_name: Pasta
 *         quantity: 200
 *         unit: grams
 *     RecipeIngredientCreate:
 *       type: object
 *       required:
 *         - recipe_id
 *         - ingredient_name
 *         - quantity
 *         - unit
 *       properties:
 *         recipe_id:
 *           type: integer
 *           description: The ID of the recipe this ingredient belongs to.
 *         ingredient_name:
 *           type: string
 *           description: The name of the ingredient.
 *         quantity:
 *           type: string
 *           description: The quantity of the ingredient.
 *         unit:
 *           type: string
 *           description: The unit of measurement for the ingredient.
 *       example:
 *         recipe_id: 1
 *         ingredient_name: Tomato Sauce
 *         quantity: 1
 *         unit: can
 *     RecipeIngredientUpdate:
 *       type: object
 *       properties:
 *         ingredient_name:
 *           type: string
 *           description: The name of the ingredient.
 *         quantity:
 *           type: string
 *           description: The quantity of the ingredient.
 *         unit:
 *           type: string
 *           description: The unit of measurement for the ingredient.
 *       example:
 *         ingredient_name: Fresh Tomatoes
 *         quantity: 400
 *         unit: grams
 */

module.exports = router;
