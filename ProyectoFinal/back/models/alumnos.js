const sequelize = require('../conexion.js');
const { DataTypes } = require('sequelize');

const alumnos = sequelize.define('alumnos', {
    numero_cuenta: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: false },
    nombre: { type: DataTypes.STRING, allowNull: false},
    ap_paterno: { type: DataTypes.STRING, allowNull: false},
    ap_materno: { type: DataTypes.STRING },
    carrera: { type: DataTypes.STRING, allowNull: false},
    correo: { type: DataTypes.STRING, allowNull: false, unique: true},
    fecha_nac: { type: DataTypes.DATE, allowNull: false}
},
{
    timestamps: false
})

module.exports = alumnos;