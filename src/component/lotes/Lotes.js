import React, { useEffect, useState, Fragment } from 'react';
import { Link } from 'react-router-dom';
import clienteAxios from '../../config/axios';
import Lote from './Lote';

const Lotes = () => {

    const usuario = JSON.parse(localStorage.getItem('usuario_activo')) || {};
    
    // Validar si es Admin
    const isAdmin = usuario.tipo && usuario.tipo.toLowerCase() === 'admin'; 
    
    // Validar si está logueado
    const estaLogueado = usuario.tipo !== undefined;

    const [lotes, guardarLotes] = useState([]);
    const [consultar, guardarConsultar] = useState(true);
    const [busqueda, guardarBusqueda] = useState('');

    useEffect(() => {
        if(consultar) {
            const consultarAPI = async () => {
                try {
                    let resultado;
                    if (isAdmin) {
                        resultado = await clienteAxios.get('/admin/consulta-lote'); 
                    } else {
                        resultado = await clienteAxios.get('/lote/consulta');
                    }
                    guardarLotes(resultado.data);
                    guardarConsultar(false);
                } catch (error) {
                    console.log(error);
                }
            }
            consultarAPI();
        }
    }, [consultar, isAdmin]);

    const lotesFiltrados = lotes.filter(lote => {
        if(lote.especie && lote.especie.nombre) {
            return lote.especie.nombre.toLowerCase().includes(busqueda.toLowerCase());
        }
        return false;
    });

    return (
        <Fragment>
            <h2>Lotes de Mercancía</h2>

            <div className="barra-herramientas">
                <div className="campo-busqueda">
                    <i className="fas fa-search"></i>
                    <input 
                        type="text"
                        placeholder="Buscar por especie..."
                        onChange={e => guardarBusqueda(e.target.value)}
                    />
                </div>

                { estaLogueado && (
                    <Link to={"/lotes/nuevo"} className="btn btn-verde nvo-tipo-btn"> 
                        <i className="fas fa-plus-circle"></i>
                        Nuevo Lote
                    </Link>
                )}
            </div>

            <ul className='grid-especies'>
                {lotesFiltrados.map(lote => (
                    <Lote 
                        key={lote._id}
                        lote={lote}
                        isAdmin={isAdmin} 
                        guardarConsultar={guardarConsultar}
                    />
                ))}
            </ul>
        </Fragment>
    );
}

export default Lotes;