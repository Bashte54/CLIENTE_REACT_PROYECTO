import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Header = () => {
    
    const navigate = useNavigate();
    const [usuario, guardarUsuario] = useState({});

    useEffect(() => {
        const usuarioStorage = JSON.parse(localStorage.getItem('usuario_activo'));
        if(usuarioStorage){
            guardarUsuario(usuarioStorage);
        }
    }, []);

    const cerrarSesion = () => {
        localStorage.removeItem('usuario_activo');
        guardarUsuario({});
        navigate('/'); 
        
        Swal.fire(
            'Sesión Cerrada',
            'Has cerrado sesión correctamente',
            'info'
        );
    }

    const esAdmin = usuario.tipo && usuario.tipo.toLowerCase() === 'admin';

    return (
        <header className="barra">
            <div className="contenedor contenido-barra">
                <div className="barra-izquierda">
                    <Link to="/" style={{ color: 'white' }}>
                        <h1>Lonja Veracruz</h1>
                    </Link>
                </div>

                <div className="barra-derecha">
                    { usuario.nombre ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                            
                            { esAdmin && (
                                <Link 
                                    to="/usuario/nuevo" 
                                    className="btn btn-verde"
                                    style={{ fontSize: '1.4rem' }}
                                >
                                    <i className="fas fa-user-plus"></i> Nuevo Usuario
                                </Link>
                            )}

                            <p style={{ color: 'white', margin: 0 }}>
                                <i className="fas fa-user-circle"></i> Hola, {usuario.nombre}
                            </p>
                            
                            <button 
                                type="button" 
                                className="btn btn-rojo"
                                onClick={cerrarSesion}
                            >
                                <i className="fas fa-sign-out-alt"></i> Cerrar Sesión
                            </button>
                        </div>
                    ) : (
                        <Link to="/iniciar-sesion" className="btn btn-verde">
                            <i className="fas fa-sign-in-alt"></i> Iniciar Sesión
                        </Link>
                    )}
                </div>
            </div>
        </header>
    )
}

export default Header;