
const express = require('express');
const router = express.Router();
const UserController = require('../controllers/usercontroller');
const { validatorUserCreate, validatorUserUpdate, validatorUserLogin } = require('../validators/uservalidator');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: API for managing users
 */

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Retrieve a list of users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: A list of users.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserCreate'
 *     responses:
 *       201:
 *         description: The created user.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Invalid input
 */
router.get('/', UserController.get);
router.post('/', validatorUserCreate, UserController.create);

/**
 * @swagger
 * /usuarios/login:
 *   post:
 *     summary: User login
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserLogin'
 *     responses:
 *       200:
 *         description: User logged in successfully, returns a JWT token.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   description: JWT authentication token.
 *       401:
 *         description: Invalid credentials
 *       400:
 *         description: Invalid input
 */
router.post('/login', validatorUserLogin, UserController.login);

/**
 * @swagger
 * /usuarios/{id}:
 *   get:
 *     summary: Retrieve a single user by ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user ID
 *     responses:
 *       200:
 *         description: A single user.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: User not found
 *   put:
 *     summary: Update a user by ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserUpdate'
 *     responses:
 *       200:
 *         description: The updated user.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: User not found
 *   delete:
 *     summary: Delete a user by ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user ID
 *     responses:
 *       204:
 *         description: User successfully deleted
 *       404:
 *         description: User not found
 */
router.get('/:id', UserController.getById);
router.put('/:id', validatorUserUpdate, UserController.update);
router.delete('/:id', UserController.destroy);

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - username
 *         - email
 *         - password_hash
 *       properties:
 *         user_id:
 *           type: integer
 *           description: The auto-generated ID of the user.
 *         username:
 *           type: string
 *           description: The username of the user.
 *         email:
 *           type: string
 *           description: The email of the user.
 *         password_hash:
 *           type: string
 *           description: The hashed password of the user.
 *         created_at:
 *           type: string
 *           format: date-time
 *           description: The date and time when the user was created.
 *       example:
 *         user_id: 1
 *         username: johndoe
 *         email: john.doe@example.com
 *         password_hash: $2a$10$somehashedpassword
 *         created_at: '2023-10-27T10:00:00Z'
 *     UserCreate:
 *       type: object
 *       required:
 *         - username
 *         - email
 *         - password_hash
 *       properties:
 *         username:
 *           type: string
 *           description: The username of the user.
 *         email:
 *           type: string
 *           description: The email of the user.
 *         password_hash:
 *           type: string
 *           description: The hashed password of the user.
 *       example:
 *         username: janedoe
 *         email: jane.doe@example.com
 *         password_hash: $2a$10$anotherhashedpassword
 *     UserUpdate:
 *       type: object
 *       properties:
 *         username:
 *           type: string
 *           description: The username of the user.
 *         email:
 *           type: string
 *           description: The email of the user.
 *         password_hash:
 *           type: string
 *           description: The hashed password of the user.
 *       example:
 *         username: janedoe_new
 *         email: jane.doe_new@example.com
 *     UserLogin:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           description: The email of the user.
 *         password:
 *           type: string
 *           description: The user's password.
 *       example:
 *         email: john.doe@example.com
 *         password: mysecretpassword
 */

module.exports = router;
