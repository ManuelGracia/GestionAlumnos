import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AgregarAlumno.css';
import logoIzquierda from './assets/LogoUasCF.png';

/* Componente principal para agregar alumnos */
function AgregarAlumno() {
  /* Estado para los datos del formulario */
  const [form, setForm] = useState({
    nombre: '',
    paterno: '',
    materno: '',
    cuenta: '',
    nacimiento: '',
    carrera: '',
    correo: '',
  });

  const navigate = useNavigate();

  /* Maneja cambios en los inputs */
  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* Envía los datos al backend para registrar alumno */
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/CrearAlumno', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: form.nombre,
          ap_paterno: form.paterno,
          ap_materno: form.materno,
          carrera: form.carrera,
          correo: form.correo,
          numero_cuenta: form.cuenta,
          fecha_nac: form.nacimiento,
        }),
      });
      if (response.ok) {
        alert('Alumno registrado');
        setForm({
          nombre: '',
          paterno: '',
          materno: '',
          cuenta: '',
          nacimiento: '',
          carrera: '',
          correo: '',
        });
      } else {
        alert('Error al registrar alumno');
      }
    } catch (error) {
      alert('No se pudo conectar con el servidor');
    }
  };

  /* Renderiza la interfaz: header, menú, formulario y footer */
  return (
    <div className="agregar-bg">
      {/* Header con logo y título */}
      <div className="agregar-header">
        <img src={logoIzquierda} alt="Logo" className="agregar-logo" />
        <h2 className="inicio-title">Módulo de Registros de Alumnos</h2>
      </div>
      {/* Subtítulo institucional */}
      <div className="agregar-subtitle">
        <p className="texto-subtitle">
          Universidad Autónoma de Sinaloa | Licenciatura en Informática
        </p>
      </div>
      {/* Menú de navegación */}
      <div className="agregar-menu">
        <div
          className="agregar-menu-opcion"
          onClick={() => navigate('/inicio')}
          style={{ cursor: 'pointer' }}
        >
          Página Inicio
        </div>
        <div className="agregar-menu-opcion" style={{ cursor: 'pointer' }}>
          Agregar Alumnos
        </div>
        <div
          className="agregar-menu-opcion"
          style={{ cursor: 'pointer' }}
          onClick={() => navigate('/buscarAlumno')}
        >
          Visualizar Alumnos
        </div>
      </div>
      {/* Formulario para capturar datos del alumno */}
      <form className="agregar-form" onSubmit={handleSubmit}>
        <h2 className="agregar-titulo">Agregar nuevo alumno:</h2>
        <div className="agregar-grid" style={{ flexDirection: 'column', gap: '38px' }}>
          {/* Fila 1: Nombre */}
          <div style={{ display: 'flex', gap: '32px', marginBottom: '18px' }}>
            <input
              className="agregar-input"
              type="text"
              name="nombre"
              placeholder="Nombre(s):"
              value={form.nombre}
              onChange={handleChange}
              required
              style={{ flex: 1 }}
            />
          </div>
          {/* Fila 2: Apellido Paterno y Apellido Materno */}
          <div style={{ display: 'flex', gap: '32px', marginBottom: '18px' }}>
            <input
              className="agregar-input"
              type="text"
              name="paterno"
              placeholder="Apellido Paterno:"
              value={form.paterno}
              onChange={handleChange}
              required
              style={{ flex: 1 }}
            />
            <input
              className="agregar-input"
              type="text"
              name="materno"
              placeholder="Apellido Materno:"
              value={form.materno}
              onChange={handleChange}
              required
              style={{ flex: 1 }}
            />
          </div>
          {/* Fila 3: No. Cuenta y Carrera */}
          <div style={{ display: 'flex', gap: '32px', marginBottom: '18px' }}>
            <input
              className="agregar-input"
              type="text"
              name="cuenta"
              placeholder="No. Cuenta:"
              value={form.cuenta}
              onChange={handleChange}
              required
              style={{ flex: 1 }}
            />
            <select
              className="agregar-input"
              name="carrera"
              value={form.carrera}
              onChange={handleChange}
              required
              style={{ flex: 1 }}
            >
              <option value="">Carrera:</option>
              <option value="Informatica">Informática</option>
              <option value="Ciencia de datos">Ciencia de Datos</option>
              <option value="ITSE">ITSE</option>
            </select>
          </div>
          {/* Fila 4: Fecha de nacimiento y Correo */}
          <div style={{ display: 'flex', gap: '32px', marginBottom: '18px' }}>
            <input
              className="agregar-input"
              type="date"
              name="nacimiento"
              placeholder="Fecha de nacimiento:"
              value={form.nacimiento}
              onChange={handleChange}
              required
              style={{ flex: 1 }}
              onFocus={e => (e.target.type = 'date')}
              onBlur={e =>
                (e.target.type = e.target.value ? 'date' : 'text')
              }
            />
            <input
              className="agregar-input"
              type="email"
              name="correo"
              placeholder="Correo:"
              value={form.correo}
              onChange={handleChange}
              required
              style={{ flex: 1 }}
            />
          </div>
        </div>
        <button className="agregar-btn" type="submit">
          Registrar Estudiante
        </button>
      </form>
      {/* Footer institucional */}
      <footer className="inicio-footer">
        © 2025 Universidad Autónoma de Sinaloa. Todos los derechos reservados.
      </footer>
    </div>
  );
}

export default AgregarAlumno;