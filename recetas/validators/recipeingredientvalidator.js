const { body } = require('express-validator');
const Recipe = require('../models/recipemodel');

const validatorRecipeIngredientCreate = [
  body('recipeId')
    .notEmpty().withMessage('El ID de la receta es requerido')
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('ingredientName')
    .notEmpty().withMessage('El nombre del ingrediente es requerido')
    .isLength({ max: 100 }).withMessage('El nombre del ingrediente debe tener menos de 100 caracteres'),
  body('quantity')
    .notEmpty().withMessage('La cantidad es requerida')
    .isLength({ max: 50 }).withMessage('La cantidad debe tener menos de 50 caracteres'),
  body('unit')
    .notEmpty().withMessage('La unidad es requerida')
    .isLength({ max: 50 }).withMessage('La unidad debe tener menos de 50 caracteres')
];

const validatorRecipeIngredientUpdate = [
  body('recipeId')
    .optional()
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('ingredientName')
    .optional()
    .isLength({ max: 100 }).withMessage('El nombre del ingrediente debe tener menos de 100 caracteres'),
  body('quantity')
    .optional()
    .isLength({ max: 50 }).withMessage('La cantidad debe tener menos de 50 caracteres'),
  body('unit')
    .optional()
    .isLength({ max: 50 }).withMessage('La unidad debe tener menos de 50 caracteres')
];

module.exports = { validatorRecipeIngredientCreate, validatorRecipeIngredientUpdate };