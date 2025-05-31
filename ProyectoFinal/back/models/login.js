const sequelize = require('../conexion.js');
const { DataTypes } = require('sequelize');

const login = sequelize.define('login', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    correo: { type: DataTypes.STRING, allowNull: false, unique: true },
    contraseña: { type: DataTypes.STRING, allowNull: false },
},
{
    timestamps: false,
    tableName: 'login'
})

module.exports = login;