const { Product, Category } = require('../models/product');

module.exports = {
  async create(req, res) {
    const { name, description, price, categoryId } = req.body;
    // validação simples
    const category = await Category.findByPk(categoryId);
    if (!category) return res.status(400).json({ message: 'Categoria inválida' });
    const product = await Product.create({ name, description, price, categoryId });
    return res.status(201).json(product);
  },

  async index(req, res) {
    const products = await Product.findAll({ include: [{ model: Category, as: 'category' }] });
    return res.json(products);
  },

  async show(req, res) {
    const { id } = req.params;
    const product = await Product.findByPk(id, { include: [{ model: Category, as: 'category' }] });
    if (!product) return res.status(404).json({ message: 'Produto não encontrado' });
    return res.json(product);
  },

  async update(req, res) {
    const { id } = req.params;
    const { name, description, price, categoryId } = req.body;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Produto não encontrado' });
    if (categoryId) {
      const category = await Category.findByPk(categoryId);
      if (!category) return res.status(400).json({ message: 'Categoria inválida' });
    }
    await product.update({ name, description, price, categoryId });
    return res.json(product);
  },

  async delete(req, res) {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Produto não encontrado' });
    await product.destroy();
    return res.status(204).send();
  }
};
