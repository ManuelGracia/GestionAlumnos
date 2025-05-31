// main.jsx: punto de entrada, define rutas principales de la app

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Login from './App.jsx'
import Inicio from './inicio.jsx'
import AgregarAlumno from './AgregarAlumno.jsx'
import BuscarAlumno from './buscarAlumno.jsx'

// Renderiza la aplicación principal con las rutas definidas
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Ruta de login (página principal) */}
        <Route path="/" element={<Login />} />
        {/* Ruta de inicio después de login */}
        <Route path="/inicio" element={<Inicio />} />
        {/* Ruta para agregar alumnos */}
        <Route path="/agregarAlumno" element={<AgregarAlumno />} />
        {/* Ruta para buscar, actualizar o eliminar alumnos */}
        <Route path="/buscarAlumno" element={<BuscarAlumno />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
