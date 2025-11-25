require('dotenv').config();
const express = require('express');
const app = express();
const logger = require('./src/middleware/logger.js');


app.use(express.json());
app.use(logger);

// rotas
app.use('/categories', require('./src/routes/categoryRoutes'));
app.use('/products', require('./src/routes/productRoutes'));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));

module.exports = app;
