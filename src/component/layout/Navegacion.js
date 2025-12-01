import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navegacion = () =>{

    const [mostrarMenu, setMostrarMenu] = useState(true);

    const toggleMenu = () => {
        setMostrarMenu(!mostrarMenu);
    }

    const usuario = JSON.parse(localStorage.getItem('usuario_activo')) || null;
    const estaLogueado = usuario !== null;
    const isAdmin = usuario && usuario.tipo && usuario.tipo.toLowerCase() === 'admin';

    return (
         <aside className="sidebar col-3">
            <div className="sidebar-header">
                <h2>{isAdmin ? 'Admin' : (estaLogueado ? 'Usuario' : 'Lonja Veracruz')}</h2>
                
                <button 
                    type="button" 
                    className="btn-menu" 
                    onClick={toggleMenu}
                >
                    <i className="fas fa-bars"></i>
                </button>
            </div>

            { mostrarMenu && (
                <nav className="navegacion">
                    
                    <Link to={"/"} className="inicio">Inicio</Link>

                    { !estaLogueado && (
                        <>
                            <Link to={"/especies"} className="pedidos">Especies</Link>
                            <Link to={"/tienda"} className="productos">Comprar</Link>
                        </>
                    )}

                    { estaLogueado && (
                        <>
                            <Link to={"/tipos"} className="productos">Tipos</Link>
                            <Link to={"/especies"} className="pedidos">Especies</Link>
                            <Link to={"/lotes"} className="productos">Lotes</Link>
                        </>
                    )}

                    { isAdmin && (
                        <Link to={"/compras/reporte"} className="productos">Reporte Ventas</Link>
                    )}

                </nav>
            )}
        </aside>
    )
}

export default Navegacion;