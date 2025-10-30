
const User = require('../models/usermodel');
const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');

// TODO: Move JWT_SECRET to environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

const UserController = {
  async get(req, res) {
    try {
      const users = await User.findAll({ where: req.query });
      res.status(200).send(users);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener los usuarios', error });
    }
  },

  async getById(req, res) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.status(404).send({ message: 'Usuario no encontrado' });
      }
      res.status(200).send(user);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener el usuario', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { password_hash, ...userData } = req.body;
      const user = await User.create({ ...userData, passwordHash: password_hash });
      res.status(201).send(user);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear el usuario', error });
    }
  },

  async login(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(401).send({ message: 'Credenciales inválidas' });
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return res.status(401).send({ message: 'Credenciales inválidas' });
      }

      const token = jwt.sign({ userId: user.userId }, JWT_SECRET, { expiresIn: '1h' });
      res.status(200).send({ token });
    } catch (error) {
      res.status(500).send({ message: 'Error al iniciar sesión', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updated = await User.update(req.body, {
        where: { userId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Usuario no encontrado' });
      }
      const user = await User.findByPk(req.params.id);
      res.status(200).send(user);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar el usuario', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await User.destroy({
        where: { userId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Usuario no encontrado' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar el usuario', error });
    }
  }
};

module.exports = UserController;
