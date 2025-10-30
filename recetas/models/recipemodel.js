
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Recipe = sequelize.define('Recipe', {
  recipeId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    field: 'recipe_id'
  },
  title: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  totalPreparationTime: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'total_preparation_time'
  },
  authorId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'author_id'
  },
  difficulty: {
    type: DataTypes.STRING(50)
  },
  portions: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'recipes',
  timestamps: false
});

module.exports = Recipe;
