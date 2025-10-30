
const express = require('express');
const router = express.Router();
const UserPurchaseController = require('../controllers/userpurchasecontroller');
const { validatorUserPurchaseCreate, validatorUserPurchaseUpdate } = require('../validators/userpurchasevalidator');

/**
 * @swagger
 * tags:
 *   name: User Purchases
 *   description: API for managing user purchases of recipes
 */

/**
 * @swagger
 * /compras_usuario:
 *   get:
 *     summary: Retrieve a list of user purchases
 *     tags: [User Purchases]
 *     responses:
 *       200:
 *         description: A list of user purchases.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UserPurchase'
 *   post:
 *     summary: Record a new user purchase
 *     tags: [User Purchases]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserPurchaseCreate'
 *     responses:
 *       201:
 *         description: The recorded user purchase.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserPurchase'
 *       400:
 *         description: Invalid input
 */
router.get('/', UserPurchaseController.get);
router.post('/', validatorUserPurchaseCreate, UserPurchaseController.create);

/**
 * @swagger
 * /compras_usuario/{id}:
 *   get:
 *     summary: Retrieve a single user purchase by ID
 *     tags: [User Purchases]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user purchase ID
 *     responses:
 *       200:
 *         description: A single user purchase.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserPurchase'
 *       404:
 *         description: User purchase not found
 *   put:
 *     summary: Update a user purchase by ID
 *     tags: [User Purchases]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user purchase ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserPurchaseUpdate'
 *     responses:
 *       200:
 *         description: The updated user purchase.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserPurchase'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: User purchase not found
 *   delete:
 *     summary: Delete a user purchase by ID
 *     tags: [User Purchases]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user purchase ID
 *     responses:
 *       204:
 *         description: User purchase successfully deleted
 *       404:
 *         description: User purchase not found
 */
router.get('/:id', UserPurchaseController.getById);
router.put('/:id', validatorUserPurchaseUpdate, UserPurchaseController.update);
router.delete('/:id', UserPurchaseController.destroy);

/**
 * @swagger
 * components:
 *   schemas:
 *     UserPurchase:
 *       type: object
 *       required:
 *         - user_id
 *         - recipe_id
 *         - amount_paid
 *       properties:
 *         purchase_id:
 *           type: integer
 *           description: The auto-generated ID of the user purchase.
 *         user_id:
 *           type: integer
 *           description: The ID of the user who made the purchase.
 *         recipe_id:
 *           type: integer
 *           description: The ID of the recipe purchased.
 *         purchase_date:
 *           type: string
 *           format: date-time
 *           description: The date and time when the purchase was made.
 *         amount_paid:
 *           type: number
 *           format: float
 *           description: The amount paid for the recipe.
 *       example:
 *         purchase_id: 1
 *         user_id: 1
 *         recipe_id: 1
 *         purchase_date: '2023-10-27T10:00:00Z'
 *         amount_paid: 9.99
 *     UserPurchaseCreate:
 *       type: object
 *       required:
 *         - user_id
 *         - recipe_id
 *         - amount_paid
 *       properties:
 *         user_id:
 *           type: integer
 *           description: The ID of the user who made the purchase.
 *         recipe_id:
 *           type: integer
 *           description: The ID of the recipe purchased.
 *         amount_paid:
 *           type: number
 *           format: float
 *           description: The amount paid for the recipe.
 *       example:
 *         user_id: 1
 *         recipe_id: 1
 *         amount_paid: 9.99
 *     UserPurchaseUpdate:
 *       type: object
 *       properties:
 *         amount_paid:
 *           type: number
 *           format: float
 *           description: The amount paid for the recipe.
 *       example:
 *         amount_paid: 12.50
 */

module.exports = router;
