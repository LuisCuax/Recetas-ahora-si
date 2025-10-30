
const express = require('express');
const router = express.Router();
const StepController = require('../controllers/stepcontroller');
const { validatorStepCreate, validatorStepUpdate } = require('../validators/stepvalidator');

/**
 * @swagger
 * tags:
 *   name: Steps
 *   description: API for managing recipe steps
 */

/**
 * @swagger
 * /pasos:
 *   get:
 *     summary: Retrieve a list of steps
 *     tags: [Steps]
 *     responses:
 *       200:
 *         description: A list of steps.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Step'
 *   post:
 *     summary: Create a new step
 *     tags: [Steps]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StepCreate'
 *     responses:
 *       201:
 *         description: The created step.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Step'
 *       400:
 *         description: Invalid input
 */
router.get('/', StepController.get);
router.post('/', validatorStepCreate, StepController.create);

/**
 * @swagger
 * /pasos/{id}:
 *   get:
 *     summary: Retrieve a single step by ID
 *     tags: [Steps]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The step ID
 *     responses:
 *       200:
 *         description: A single step.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Step'
 *       404:
 *         description: Step not found
 *   put:
 *     summary: Update a step by ID
 *     tags: [Steps]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The step ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StepUpdate'
 *     responses:
 *       200:
 *         description: The updated step.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Step'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Step not found
 *   delete:
 *     summary: Delete a step by ID
 *     tags: [Steps]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The step ID
 *     responses:
 *       204:
 *         description: Step successfully deleted
 *       404:
 *         description: Step not found
 */
router.get('/:id', StepController.getById);
router.put('/:id', validatorStepUpdate, StepController.update);
router.delete('/:id', StepController.destroy);

/**
 * @swagger
 * components:
 *   schemas:
 *     Step:
 *       type: object
 *       required:
 *         - recipe_id
 *         - step_number
 *         - description
 *       properties:
 *         step_id:
 *           type: integer
 *           description: The auto-generated ID of the step.
 *         recipe_id:
 *           type: integer
 *           description: The ID of the recipe this step belongs to.
 *         step_number:
 *           type: integer
 *           description: The order of the step in the recipe.
 *         description:
 *           type: string
 *           description: The description of the step.
 *       example:
 *         step_id: 1
 *         recipe_id: 1
 *         step_number: 1
 *         description: Boil water in a large pot.
 *     StepCreate:
 *       type: object
 *       required:
 *         - recipe_id
 *         - step_number
 *         - description
 *       properties:
 *         recipe_id:
 *           type: integer
 *           description: The ID of the recipe this step belongs to.
 *         step_number:
 *           type: integer
 *           description: The order of the step in the recipe.
 *         description:
 *           type: string
 *           description: The description of the step.
 *       example:
 *         recipe_id: 1
 *         step_number: 1
 *         description: Boil water in a large pot.
 *     StepUpdate:
 *       type: object
 *       properties:
 *         step_number:
 *           type: integer
 *           description: The order of the step in the recipe.
 *         description:
 *           type: string
 *           description: The description of the step.
 *       example:
 *         step_number: 2
 *         description: Add salt to the boiling water.
 */

module.exports = router;
