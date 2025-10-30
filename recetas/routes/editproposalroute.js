
const express = require('express');
const router = express.Router();
const EditProposalController = require('../controllers/editproposalcontroller');
const { validatorEditProposalCreate, validatorEditProposalUpdate } = require('../validators/editproposalvalidator');

/**
 * @swagger
 * tags:
 *   name: Edit Proposals
 *   description: API for managing recipe edit proposals
 */

/**
 * @swagger
 * /propuestas_edicion:
 *   get:
 *     summary: Retrieve a list of edit proposals
 *     tags: [Edit Proposals]
 *     responses:
 *       200:
 *         description: A list of edit proposals.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/EditProposal'
 *   post:
 *     summary: Create a new edit proposal
 *     tags: [Edit Proposals]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EditProposalCreate'
 *     responses:
 *       201:
 *         description: The created edit proposal.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EditProposal'
 *       400:
 *         description: Invalid input
 */
router.get('/', EditProposalController.get);
router.post('/', validatorEditProposalCreate, EditProposalController.create);

/**
 * @swagger
 * /propuestas_edicion/{id}:
 *   get:
 *     summary: Retrieve a single edit proposal by ID
 *     tags: [Edit Proposals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The edit proposal ID
 *     responses:
 *       200:
 *         description: A single edit proposal.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EditProposal'
 *       404:
 *         description: Edit proposal not found
 *   put:
 *     summary: Update an edit proposal by ID
 *     tags: [Edit Proposals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The edit proposal ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EditProposalUpdate'
 *     responses:
 *       200:
 *         description: The updated edit proposal.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EditProposal'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Edit proposal not found
 *   delete:
 *     summary: Delete an edit proposal by ID
 *     tags: [Edit Proposals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The edit proposal ID
 *     responses:
 *       204:
 *         description: Edit proposal successfully deleted
 *       404:
 *         description: Edit proposal not found
 */
router.get('/:id', EditProposalController.getById);
router.put('/:id', validatorEditProposalUpdate, EditProposalController.update);
router.delete('/:id', EditProposalController.destroy);

/**
 * @swagger
 * components:
 *   schemas:
 *     EditProposal:
 *       type: object
 *       required:
 *         - recipe_id
 *         - proposer_id
 *         - proposed_changes
 *       properties:
 *         proposal_id:
 *           type: integer
 *           description: The auto-generated ID of the edit proposal.
 *         recipe_id:
 *           type: integer
 *           description: The ID of the recipe being proposed for edit.
 *         proposer_id:
 *           type: integer
 *           description: The ID of the user who proposed the edit.
 *         proposed_changes:
 *           type: object
 *           description: JSON object containing the proposed changes.
 *         status:
 *           type: string
 *           enum:
 *             - pending
 *             - approved
 *             - rejected
 *           description: The status of the edit proposal.
 *         created_at:
 *           type: string
 *           format: date-time
 *           description: The date and time when the proposal was created.
 *       example:
 *         proposal_id: 1
 *         recipe_id: 1
 *         proposer_id: 1
 *         proposed_changes: { "title": "New Title", "description": "Updated description" }
 *         status: pending
 *         created_at: '2023-10-27T10:00:00Z'
 *     EditProposalCreate:
 *       type: object
 *       required:
 *         - recipe_id
 *         - proposer_id
 *         - proposed_changes
 *       properties:
 *         recipe_id:
 *           type: integer
 *           description: The ID of the recipe being proposed for edit.
 *         proposer_id:
 *           type: integer
 *           description: The ID of the user who proposed the edit.
 *         proposed_changes:
 *           type: object
 *           description: JSON object containing the proposed changes.
 *       example:
 *         recipe_id: 1
 *         proposer_id: 1
 *         proposed_changes: { "title": "New Title", "description": "Updated description" }
 *     EditProposalUpdate:
 *       type: object
 *       properties:
 *         proposed_changes:
 *           type: object
 *           description: JSON object containing the proposed changes.
 *         status:
 *           type: string
 *           enum:
 *             - pending
 *             - approved
 *             - rejected
 *           description: The status of the edit proposal.
 *       example:
 *         status: approved
 */

module.exports = router;
