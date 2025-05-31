const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const alumnos = require('./models/alumnos');
const login = require('./models/login');

const app = express();
const puerto = 3000;

app.use(bodyParser.json());
app.use(cors());

app.listen(puerto, () => {
    console.log(`Servidor escuchando en http://localhost:${puerto}`);
});

// RUTA DE LOGIN
app.post('/login', async (req, res) => {
    const { correo, contraseña } = req.body;
    if (!correo || !contraseña) {
        return res.status(400).json({ message: 'Faltan datos' });
    }
    try {
        const usuario = await login.findOne({ where: { correo, contraseña } });
        if (usuario) {
            res.status(200).json({ message: 'Login exitoso' });
        } else {
            res.status(401).json({ message: 'Credenciales incorrectas' });
        }
    } catch (error) {
        console.error('Error en la solicitud de login:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
})

//Ruta GET para buscar alumnos por numero_cuenta o todos
app.get('/BuscarAlumnos', async (req, res) => {
  const { numero_cuenta } = req.query;
  if (numero_cuenta) {
    const data = await alumnos.findAll({ where: { numero_cuenta } });
    res.json(data);
  } else {
    const data = await alumnos.findAll();
    res.json(data);
  }
});
// Ruta POST para crear un nuevo alumno
app.post('/CrearAlumno', async (req, res) => {
    const { numero_cuenta, nombre, ap_paterno, ap_materno, carrera, correo, fecha_nac } = req.body;
    const data = await alumnos.create({
        numero_cuenta,
        nombre,
        ap_paterno,
        ap_materno,
        carrera,
        correo,
        fecha_nac
    });
    res.send(data);
});

// Ruta PUT para actualizar un alumno
app.put('/ActualizarAlumno/:numero_cuenta', async (req, res) => {
    const { numero_cuenta } = req.params;
    const { nombre, ap_paterno, ap_materno, carrera, correo, fecha_nac } = req.body;
    const data = await alumnos.update({
        nombre,
        ap_paterno,
        ap_materno,
        carrera,
        correo,
        fecha_nac
    }, {
        where: { numero_cuenta }
    });
    res.send(data);
});

// Ruta DELETE para eliminar un alumno
app.delete('/EliminarAlumno/:numero_cuenta', async (req, res) => {
    const { numero_cuenta } = req.params;
    const data = await alumnos.destroy({
        where: { numero_cuenta }
    });
    res.send(data);
});