import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Inicio.css';
import logoIzquierda from './assets/LogoUasCF.png';
import alumnos from './assets/alumnos-preparatoria.jpg';
import edificio1 from './assets/EDIFICIO_UAS.jpg';
import edificio2 from './assets/EdificioUAS.jpeg';

/* Componente principal de la página de inicio */
function Inicio({ onContinuar }) {
  const navigate = useNavigate();

  /* Renderiza la interfaz: header, subtítulo, menú, contenido principal y footer */
  return (
    <div className="inicio-bg">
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
        <div className="inicio-menu-opcion">Página Inicio</div>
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
      {/* Contenido principal: texto institucional e imágenes */}
      <div className="inicio-content">
        <div className="inicio-text">
          <h1><b>"Formamos el presente, construimos el futuro"</b></h1>
          <p>
            En la Universidad Autónoma de Sinaloa, cada estudiante representa una historia, un sueño, un camino en formación.
          </p>
          <p>
            Este portal nace como parte de nuestro compromiso con la excelencia y la mejora continua, brindando las herramientas necesarias para que el recorrido académico de cada alumno esté siempre respaldado por una gestión ágil, transparente y humana.
          </p>
          <p>
            Porque detrás de cada registro, actualización o decisión... hay una vida que está creciendo, aprendiendo y transformando al mundo.
          </p>
          <p>
            Bienvenidos al sistema que respalda el talento de nuestra comunidad universitaria.
          </p>
        </div>
        <div className="inicio-images">
          <img src={edificio1} alt="Edificio UAS" className="inicio-img" />
          <img src={alumnos} alt="Alumnos" className="inicio-img" />
          <img src={edificio2} alt="Edificio UAS 2" className="inicio-img" />
        </div>
      </div>
      {/* Footer institucional */}
      <footer className="inicio-footer">
        © 2025 Universidad Autónoma de Sinaloa. Todos los derechos reservados.
      </footer>
    </div>
  );
}

export default Inicio;