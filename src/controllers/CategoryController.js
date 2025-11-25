const { Category } = require('../models/category');

module.exports = {
  async create(req, res) {
    const { name } = req.body;
    const category = await Category.create({ name });
    return res.status(201).json(category);
  },

  async index(req, res) {
    const categories = await Category.findAll();
    return res.json(categories);
  },

  async show(req, res) {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ message: 'Categoria não encontrada' });
    return res.json(category);
  },

  async update(req, res) {
    const { id } = req.params;
    const { name } = req.body;
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ message: 'Categoria não encontrada' });
    await category.update({ name });
    return res.json(category);
  },

  async delete(req, res) {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ message: 'Categoria não encontrada' });
    await category.destroy();
    return res.status(204).send();
  }
};
