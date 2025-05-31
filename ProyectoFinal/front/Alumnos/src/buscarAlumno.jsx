import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logoIzquierda from './assets/LogoUasCF.png';
import iconUser from './assets/eliminarUsuario.png'; 
import './buscarAlumno.css';

/* Componente principal para buscar, actualizar y eliminar alumnos */
function BuscarAlumno() {
  const navigate = useNavigate();
  /* Estado para el número de cuenta a buscar */
  const [buscarNumCuenta, setBuscarNumCuenta] = useState('');
  /* Estado para los datos del alumno */
  const [alumno, setAlumno] = useState({
    nombre: '',
    ap_materno: '',
    ap_paterno: '',
    carrera: '',
    numero_cuenta: '',
    correo: '',
    fecha_nac: ''
  });
  /* Estado para controlar el modo edición */
  const [editMode, setEditMode] = useState(false);

  /* Busca un alumno por número de cuenta */
  const handleBuscar = async () => {
    if (!buscarNumCuenta) return;
    try {
      const response = await fetch(`http://localhost:3000/BuscarAlumnos?numero_cuenta=${buscarNumCuenta}`);
      if (response.ok) {
        const data = await response.json();
        if (data.length > 0) {
          setAlumno(data[0]);
          setEditMode(false);
        } else {
          alert('Alumno no encontrado');
          setAlumno({
            nombre: '',
            ap_materno: '',
            ap_paterno: '',
            carrera: '',
            numero_cuenta: '',
            correo: '',
            fecha_nac: ''
          });
        }
      } else {
        alert('Error al buscar alumno');
      }
    } catch (error) {
      alert('Error de conexión');
    }
  };

  /* Maneja cambios en los inputs del formulario */
  const handleInputChange = (e) => {
    setAlumno({ ...alumno, [e.target.name]: e.target.value });
  };

  /* Actualiza los datos del alumno */
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:3000/ActualizarAlumno/${alumno.numero_cuenta}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: alumno.nombre,
          ap_paterno: alumno.ap_paterno,
          ap_materno: alumno.ap_materno,
          carrera: alumno.carrera,
          correo: alumno.correo,
          fecha_nac: alumno.fecha_nac,
        }),
      });
      if (response.ok) {
        alert('Alumno actualizado');
        setEditMode(false);
      } else {
        alert('Error al actualizar alumno');
      }
    } catch (error) {
      alert('Error de conexión');
    }
  };

  /* Elimina el alumno actual */
  const handleEliminar = async () => {
    if (!alumno.numero_cuenta) return;
    const confirmado = window.confirm(
      `¿Seguro que quieres eliminar al alumno con número de cuenta ${alumno.numero_cuenta}?`
    );
    if (confirmado) {
      try {
        const response = await fetch(`http://localhost:3000/EliminarAlumno/${alumno.numero_cuenta}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          alert('Alumno eliminado');
          setAlumno({
            nombre: '',
            ap_materno: '',
            ap_paterno: '',
            carrera: '',
            numero_cuenta: '',
            correo: '',
            fecha_nac: ''
          });
        } else {
          alert('Error al eliminar alumno');
        }
      } catch (error) {
        alert('Error de conexión');
      }
    }
  };

  /* Renderiza la interfaz: header, menú, barra de búsqueda, formulario y footer */
  return (
    <div className="buscar-bg">
      {/* Header con logo y título */}
      <div className="inicio-header">
        <img src={logoIzquierda} alt="Logo" className="inicio-logo" />
        <h2 className="inicio-title">Módulo de Registros de Alumnos</h2>
      </div>
      {/* Subtítulo institucional */}
      <div className="inicio-subtitle">
        <p className='texto-subtitle'>  Universidad Autónoma de Sinaloa | Licenciatura en Informática </p> 
      </div>
      {/* Menú de navegación */}
      <div className="inicio-menu">
        <div
          className="inicio-menu-opcion"
          onClick={() => navigate('/')}
          style={{ cursor: 'pointer' }}
        >
          Página Inicio
        </div>
        <div
          className="inicio-menu-opcion"
          onClick={() => navigate('/agregarAlumno')}
          style={{ cursor: 'pointer' }}
        >
          Agregar Alumnos
        </div>
        <div
          className="inicio-menu-opcion"
          onClick={() => navigate('/buscarAlumno')}
          style={{ cursor: 'pointer' }}
        >
          Visualizar Alumnos
        </div>
      </div>
      {/* Barra de búsqueda por número de cuenta */}
      <div className="buscar-barra">
        <span className="buscar-barra-label">No. Cuenta</span>
        <input
          className="buscar-barra-input"
          type="text"
          placeholder="Buscar número de cuenta..."
          value={buscarNumCuenta}
          onChange={e => setBuscarNumCuenta(e.target.value)}
        />
        <span
          className="buscar-barra-icon"
          style={{ cursor: 'pointer' }}
          onClick={handleBuscar}
        >
          🔍
        </span>
      </div>
      {/* Formulario para mostrar y editar datos del alumno */}
      <div className="buscar-form-container">
        <form className="buscar-form" onSubmit={editMode ? handleUpdate : e => { e.preventDefault(); setEditMode(true); }}>
          <h2 className="buscar-form-title">Actualizar datos de estudiante:</h2>
          {/* Icono para eliminar alumno */}
          <div className="buscar-form-icon" style={{ cursor: 'pointer' }} onClick={handleEliminar}>
            <img src={iconUser} alt="icon user" />
          </div>
          <div className="buscar-grid" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Fila 1: Nombre */}
            <div style={{ display: 'flex', gap: '32px' }}>
              <input
                className="buscar-input"
                placeholder="Nombre(s):"
                name="nombre"
                value={alumno.nombre}
                onChange={handleInputChange}
                readOnly={!editMode}
                style={{ flex: 1 }}
              />
            </div>
            {/* Fila 2: Apellido Paterno y Apellido Materno */}
            <div style={{ display: 'flex', gap: '32px' }}>
              <input
                className="buscar-input"
                placeholder="Apellido Paterno:"
                name="ap_paterno"
                value={alumno.ap_paterno}
                onChange={handleInputChange}
                readOnly={!editMode}
                style={{ flex: 1 }}
              />
              <input
                className="buscar-input"
                placeholder="Apellido Materno:"
                name="ap_materno"
                value={alumno.ap_materno}
                onChange={handleInputChange}
                readOnly={!editMode}
                style={{ flex: 1 }}
              />
            </div>
            {/* Fila 3: No. Cuenta y Carrera */}
            <div style={{ display: 'flex', gap: '32px' }}>
              <input
                className="buscar-input"
                placeholder="No. Cuenta:"
                name="numero_cuenta"
                value={alumno.numero_cuenta}
                readOnly
                style={{ flex: 1 }}
              />
              {/* Selector de carrera solo en modo edición */}
              {!editMode ? (
                <input
                  className="buscar-input"
                  placeholder="Carrera:"
                  name="carrera"
                  value={alumno.carrera}
                  readOnly
                  style={{ flex: 1 }}
                />
              ) : (
                <select
                  className="buscar-input"
                  name="carrera"
                  value={alumno.carrera}
                  onChange={handleInputChange}
                  style={{ flex: 1 }}
                >
                  <option value="">Selecciona carrera</option>
                  {["Informatica", "Ciencia de Datos", "ITSE"].filter(
                    carrera => carrera !== alumno.carrera
                  ).map(carrera => (
                    <option key={carrera} value={carrera}>{carrera}</option>
                  ))}
                  {alumno.carrera && (
                    <option value={alumno.carrera}>{alumno.carrera}</option>
                  )}
                </select>
              )}
            </div>
            {/* Fila 4: Fecha de nacimiento y Correo */}
            <div style={{ display: 'flex', gap: '32px' }}>
              <input
                className="buscar-input"
                placeholder="Fecha de nacimiento:"
                name="fecha_nac"
                value={alumno.fecha_nac}
                onChange={handleInputChange}
                readOnly={!editMode}
                style={{ flex: 1 }}
              />
              <input
                className="buscar-input"
                placeholder="Correo:"
                name="correo"
                value={alumno.correo}
                onChange={handleInputChange}
                readOnly={!editMode}
                style={{ flex: 1 }}
              />
            </div>
          </div>
          {/* Botón para actualizar o guardar cambios */}
          <div className="buscar-botones">
            {!editMode ? (
              <button className="buscar-btn" type="submit">
                Actualizar datos de estudiante
              </button>
            ) : (
              <button className="buscar-btn" type="submit">
                Guardar
              </button>
            )}
          </div>
        </form>
      </div>
      {/* Footer institucional */}
      <footer className="buscar-footer">
        © 2025 Universidad Autónoma de Sinaloa. Todos los derechos reservados.
      </footer>
    </div>
  );
}

export default BuscarAlumno;