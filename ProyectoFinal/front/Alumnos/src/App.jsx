import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'
import logoIzquierda from './assets/LogoUasCF.png'
import logoCentro from './assets/LogoUas.png'

/* Componente de login para el sistema de registros */
function Login() {
  /* Estados para los campos del formulario y mensajes de error */
  const [correo, setCorreo] = useState('')
  const [contraseña, setContraseña] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  /* Maneja el envío del formulario de login */
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ correo, contraseña }),
      })
      const data = await response.json()
      if (response.ok) {
        navigate('/inicio')
      } else {
        setError(data.message || 'Error al iniciar sesión')
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor')
    }
  }

  /* Renderiza la interfaz: header, subtítulo, formulario y logos */
  return (
    <div className="login-bg">
      {/* Header con logo y título */}
      <div className="login-header">
        <img
          src={logoIzquierda}
          alt="Logo"
          className="logo-izquierda"
        />
        <h2 className="login-title">Módulo de Registros de Alumnos</h2>
      </div>
      {/* Subtítulo institucional */}
      <div className="login-subtitle">
        <p className='texto-subtitle'> Universidad Autónoma de Sinaloa | Licenciatura en Informática </p>
      </div>
      {/* Contenedor centrado del formulario */}
      <div className="login-center">
        <form className="login-card" onSubmit={handleSubmit}>
          {/* Logo central en la tarjeta */}
          <div className="login-card-header">
            <img
              src={logoCentro}
              alt="Logo"
              className="logo-centro"
            />
          </div>
          {/* Inputs y botón de login */}
          <div className="login-card-body">
            <input
              type="text"
              placeholder="Correo:"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              className="login-input"
              required
            />
            <input
              type="password"
              placeholder="Contraseña:"
              value={contraseña}
              onChange={(e) => setContraseña(e.target.value)}
              className="login-input"
              required
            />
            <button type="submit" className="login-btn">
              Iniciar sesión
            </button>
            {/* Mensaje de error si ocurre */}
            {error && <div style={{ color: 'red', marginTop: '10px' }}>{error}</div>}
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
