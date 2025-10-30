
const express = require('express');
const router = express.Router();
const RecipeController = require('../controllers/recipecontroller');
const { validatorRecipeCreate, validatorRecipeUpdate } = require('../validators/recipevalidator');

/**
 * @swagger
 * tags:
 *   name: Recipes
 *   description: API for managing recipes
 */

/**
 * @swagger
 * /recetas:
 *   get:
 *     summary: Retrieve a list of recipes
 *     tags: [Recipes]
 *     responses:
 *       200:
 *         description: A list of recipes.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Recipe'
 *   post:
 *     summary: Create a new recipe
 *     tags: [Recipes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RecipeCreate'
 *     responses:
 *       201:
 *         description: The created recipe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Recipe'
 *       400:
 *         description: Invalid input
 */
router.get('/', RecipeController.get);
router.post('/', validatorRecipeCreate, RecipeController.create);

/**
 * @swagger
 * /recetas/{id}:
 *   get:
 *     summary: Retrieve a single recipe by ID
 *     tags: [Recipes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The recipe ID
 *     responses:
 *       200:
 *         description: A single recipe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Recipe'
 *       404:
 *         description: Recipe not found
 *   put:
 *     summary: Update a recipe by ID
 *     tags: [Recipes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The recipe ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RecipeUpdate'
 *     responses:
 *       200:
 *         description: The updated recipe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Recipe'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Recipe not found
 *   delete:
 *     summary: Delete a recipe by ID
 *     tags: [Recipes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The recipe ID
 *     responses:
 *       204:
 *         description: Recipe successfully deleted
 *       404:
 *         description: Recipe not found
 */
router.get('/:id', RecipeController.getById);
router.put('/:id', validatorRecipeUpdate, RecipeController.update);
router.delete('/:id', RecipeController.destroy);

/**
 * @swagger
 * components:
 *   schemas:
 *     Recipe:
 *       type: object
 *       required:
 *         - author_id
 *         - title
 *         - total_preparation_time
 *       properties:
 *         recipe_id:
 *           type: integer
 *           description: The auto-generated ID of the recipe.
 *         author_id:
 *           type: integer
 *           description: The ID of the author of the recipe.
 *         title:
 *           type: string
 *           description: The title of the recipe.
 *         description:
 *           type: string
 *           description: A detailed description of the recipe.
 *         total_preparation_time:
 *           type: integer
 *           description: The total time required to prepare the recipe in minutes.
 *         difficulty:
 *           type: string
 *           description: The difficulty level of the recipe (e.g., Easy, Medium, Hard).
 *         portions:
 *           type: integer
 *           description: The number of portions the recipe yields.
 *       example:
 *         recipe_id: 1
 *         author_id: 1
 *         title: Delicious Pasta
 *         description: A simple yet delicious pasta recipe.
 *         total_preparation_time: 30
 *         difficulty: Easy
 *         portions: 4
 *     RecipeCreate:
 *       type: object
 *       required:
 *         - author_id
 *         - title
 *         - total_preparation_time
 *       properties:
 *         author_id:
 *           type: integer
 *           description: The ID of the author of the recipe.
 *         title:
 *           type: string
 *           description: The title of the recipe.
 *         description:
 *           type: string
 *           description: A detailed description of the recipe.
 *         total_preparation_time:
 *           type: integer
 *           description: The total time required to prepare the recipe in minutes.
 *         difficulty:
 *           type: string
 *           description: The difficulty level of the recipe (e.g., Easy, Medium, Hard).
 *         portions:
 *           type: integer
 *           description: The number of portions the recipe yields.
 *       example:
 *         author_id: 1
 *         title: Delicious Pasta
 *         description: A simple yet delicious pasta recipe.
 *         total_preparation_time: 30
 *         difficulty: Easy
 *         portions: 4
 *     RecipeUpdate:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *           description: The title of the recipe.
 *         description:
 *           type: string
 *           description: A detailed description of the recipe.
 *         total_preparation_time:
 *           type: integer
 *           description: The total time required to prepare the recipe in minutes.
 *         difficulty:
 *           type: string
 *           description: The difficulty level of the recipe (e.g., Easy, Medium, Hard).
 *         portions:
 *           type: integer
 *           description: The number of portions the recipe yields.
 *       example:
 *         title: Super Delicious Pasta
 *         description: An updated simple yet delicious pasta recipe.
 *         total_preparation_time: 35
 *         difficulty: Medium
 *         portions: 6
 */

module.exports = router;
