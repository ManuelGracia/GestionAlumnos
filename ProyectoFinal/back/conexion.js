const Sequelize = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './conexion.sqlite',
})

module.exports = sequelize;