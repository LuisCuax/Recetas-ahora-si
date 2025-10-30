
const express = require('express');
const router = express.Router();
const RatingController = require('../controllers/ratingcontroller');
const { validatorRatingCreate, validatorRatingUpdate } = require('../validators/ratingvalidator');

/**
 * @swagger
 * tags:
 *   name: Ratings
 *   description: API for managing recipe ratings
 */

/**
 * @swagger
 * /calificaciones:
 *   get:
 *     summary: Retrieve a list of ratings
 *     tags: [Ratings]
 *     responses:
 *       200:
 *         description: A list of ratings.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Rating'
 *   post:
 *     summary: Create a new rating
 *     tags: [Ratings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RatingCreate'
 *     responses:
 *       201:
 *         description: The created rating.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Rating'
 *       400:
 *         description: Invalid input
 */
router.get('/', RatingController.get);
router.post('/', validatorRatingCreate, RatingController.create);

/**
 * @swagger
 * /calificaciones/{id}:
 *   get:
 *     summary: Retrieve a single rating by ID
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The rating ID
 *     responses:
 *       200:
 *         description: A single rating.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Rating'
 *       404:
 *         description: Rating not found
 *   put:
 *     summary: Update a rating by ID
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The rating ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RatingUpdate'
 *     responses:
 *       200:
 *         description: The updated rating.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Rating'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Rating not found
 *   delete:
 *     summary: Delete a rating by ID
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The rating ID
 *     responses:
 *       204:
 *         description: Rating successfully deleted
 *       404:
 *         description: Rating not found
 */
router.get('/:id', RatingController.getById);
router.put('/:id', validatorRatingUpdate, RatingController.update);
router.delete('/:id', RatingController.destroy);

/**
 * @swagger
 * components:
 *   schemas:
 *     Rating:
 *       type: object
 *       required:
 *         - recipe_id
 *         - user_id
 *         - score
 *       properties:
 *         rating_id:
 *           type: integer
 *           description: The auto-generated ID of the rating.
 *         recipe_id:
 *           type: integer
 *           description: The ID of the recipe being rated.
 *         user_id:
 *           type: integer
 *           description: The ID of the user who gave the rating.
 *         score:
 *           type: integer
 *           description: The rating score (e.g., 1-5).
 *         comment:
 *           type: string
 *           description: Optional comment for the rating.
 *         created_at:
 *           type: string
 *           format: date-time
 *           description: The date and time when the rating was created.
 *       example:
 *         rating_id: 1
 *         recipe_id: 1
 *         user_id: 1
 *         score: 5
 *         comment: Excellent recipe!
 *         created_at: '2023-10-27T10:00:00Z'
 *     RatingCreate:
 *       type: object
 *       required:
 *         - recipe_id
 *         - user_id
 *         - score
 *       properties:
 *         recipe_id:
 *           type: integer
 *           description: The ID of the recipe being rated.
 *         user_id:
 *           type: integer
 *           description: The ID of the user who gave the rating.
 *         score:
 *           type: integer
 *           description: The rating score (e.g., 1-5).
 *         comment:
 *           type: string
 *           description: Optional comment for the rating.
 *       example:
 *         recipe_id: 1
 *         user_id: 1
 *         score: 4
 *         comment: Very good, but a bit spicy.
 *     RatingUpdate:
 *       type: object
 *       properties:
 *         score:
 *           type: integer
 *           description: The rating score (e.g., 1-5).
 *         comment:
 *           type: string
 *           description: Optional comment for the rating.
 *       example:
 *         score: 5
 *         comment: Absolutely perfect!
 */

module.exports = router;
