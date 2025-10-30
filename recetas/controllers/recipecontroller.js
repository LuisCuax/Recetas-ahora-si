
const Recipe = require('../models/recipemodel');
const User = require('../models/usermodel');
const { validationResult } = require('express-validator');

const RecipeController = {
  async get(req, res) {
    try {
      const recipes = await Recipe.findAll({
        where: req.query,
        include: [{ model: User, as: 'author' }]
      });
      res.status(200).send(recipes);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener las recetas', error });
    }
  },

  async getById(req, res) {
    try {
      const recipe = await Recipe.findByPk(req.params.id, {
        include: [{ model: User, as: 'author' }]
      });
      if (!recipe) {
        return res.status(404).send({ message: 'Receta no encontrada' });
      }
      res.status(200).send(recipe);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener la receta', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { total_preparation_time, author_id, difficulty, portions, ...otherData } = req.body;
      const recipe = await Recipe.create({
        ...otherData,
        totalPreparationTime: total_preparation_time,
        authorId: author_id,
        difficulty: difficulty,
        portions: portions
      });
      res.status(201).send(recipe);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear la receta', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { total_preparation_time, author_id, difficulty, portions, ...otherData } = req.body;
      const updateData = {
        ...otherData,
        ...(total_preparation_time !== undefined && { totalPreparationTime: total_preparation_time }),
        ...(author_id !== undefined && { authorId: author_id }),
        ...(difficulty !== undefined && { difficulty: difficulty }),
        ...(portions !== undefined && { portions: portions })
      };

      const updated = await Recipe.update(updateData, {
        where: { recipeId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Receta no encontrada' });
      }
      const recipe = await Recipe.findByPk(req.params.id);
      res.status(200).send(recipe);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar la receta', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await Recipe.destroy({
        where: { recipeId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Receta no encontrada' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar la receta', error });
    }
  }
};

module.exports = RecipeController;
