const { body } = require('express-validator');
const User = require('../models/usermodel');

const validatorRecipeCreate = [
  body('title')
    .notEmpty().withMessage('El título es requerido')
    .isLength({ max: 150 }).withMessage('El título debe tener menos de 150 caracteres'),
  body('description').optional(),
  body('total_preparation_time')
    .notEmpty().withMessage('El tiempo total de preparación es requerido')
    .isInt().withMessage('El tiempo total de preparación debe ser un número entero'),
  body('author_id')
    .notEmpty().withMessage('El ID del autor es requerido')
    .isInt().withMessage('El ID del autor debe ser un número entero')
    .custom(async (value) => {
      const user = await User.findByPk(value);
      if (!user) {
        return Promise.reject('Autor no encontrado');
      }
    }),
  body('difficulty')
    .optional()
    .isLength({ max: 50 }).withMessage('La dificultad debe tener menos de 50 caracteres'),
  body('portions')
    .optional()
    .isInt().withMessage('Las porciones deben ser un número entero')
];

const validatorRecipeUpdate = [
    body('title')
    .optional()
    .isLength({ max: 150 }).withMessage('El título debe tener menos de 150 caracteres'),
  body('description').optional(),
  body('total_preparation_time')
    .optional()
    .isInt().withMessage('El tiempo total de preparación debe ser un número entero'),
  body('author_id')
    .optional()
    .isInt().withMessage('El ID del autor debe ser un número entero')
    .custom(async (value) => {
      const user = await User.findByPk(value);
      if (!user) {
        return Promise.reject('Autor no encontrado');
      }
    }),
  body('difficulty')
    .optional()
    .isLength({ max: 50 }).withMessage('La dificultad debe tener menos de 50 caracteres'),
  body('portions')
    .optional()
    .isInt().withMessage('Las porciones deben ser un número entero')
];

module.exports = { validatorRecipeCreate, validatorRecipeUpdate };