import React, { useEffect, useState, Fragment } from 'react';
import { Link } from 'react-router-dom';
import clienteAxios from '../../config/axios';
import Tipo from './Tipo';

const Tipos = () => {

    const usuario = JSON.parse(localStorage.getItem('usuario_activo')) || {};
    const isAdmin = usuario.tipo && usuario.tipo.toLowerCase() === 'admin'; 

    const [tipos, guardarTipos] = useState([]);
    const [consultar, guardarConsultar] = useState(true);
    
    const [busqueda, guardarBusqueda] = useState('');

    useEffect(() => {
        if(consultar) {
            const consultarAPI = async () => {
                try {
                    let resultado;
                    
                    if (isAdmin) {

                        resultado = await clienteAxios.get('/admin/consulta-tipo'); 
                    } else {
                        resultado = await clienteAxios.get('/tipo/consulta');
                    }

                    guardarTipos(resultado.data);
                    guardarConsultar(false);
                } catch (error) {
                    console.log(error);
                }
            }
            consultarAPI();
        }
    }, [consultar, isAdmin]);

    const tiposFiltrados = tipos.filter(tipo => 
        tipo.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <Fragment>
            <h2>Tipos de Productos</h2>

            <div className="barra-herramientas">
            
                <div className="campo-busqueda">
                    <i className="fas fa-search"></i>
                    <input 
                        type="text"
                        placeholder="Buscar tipo..."
                        onChange={e => guardarBusqueda(e.target.value)}
                    />
                </div>

                { isAdmin && (
                    <Link to={"/tipo/crear"} className="btn btn-verde nvo-tipo-btn"> 
                        <i className="fas fa-plus-circle"></i>
                        Nuevo Tipo
                    </Link>
                )}
            </div>

            <ul className='grid-tipos'>
                {tiposFiltrados.map(tipo => (
                    <Tipo 
                        key={tipo._id}
                        tipo={tipo}
                        isAdmin={isAdmin}
                        guardarConsultar={guardarConsultar}
                    />
                ))}
            </ul>
        </Fragment>
    );
}

export default Tipos;