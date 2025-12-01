import React, { useEffect, useState, Fragment } from 'react';
import { Link } from 'react-router-dom';
import clienteAxios from '../../config/axios';
import Especie from './Especie';

const Especies = () => {

    const usuario = JSON.parse(localStorage.getItem('usuario_activo')) || {};
    const isAdmin = usuario.tipo && usuario.tipo.toLowerCase() === 'admin'; 

    const [especies, guardarEspecies] = useState([]);
    const [consultar, guardarConsultar] = useState(true);
    const [busqueda, guardarBusqueda] = useState('');

    useEffect(() => {
        if(consultar) {
            const consultarAPI = async () => {
                try {
                    let resultado;
                    if (isAdmin) {
                        resultado = await clienteAxios.get('/admin/consulta-especie'); 
                    } else {
                        resultado = await clienteAxios.get('/especie/consulta');
                    }
                    guardarEspecies(resultado.data);
                    guardarConsultar(false);
                } catch (error) {
                    console.log(error);
                }
            }
            consultarAPI();
        }
    }, [consultar, isAdmin]);

    const especiesFiltradas = especies.filter(especie => 
        especie.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <Fragment>
            <h2>Especies de Mariscos</h2>

            <div className="barra-herramientas">
                <div className="campo-busqueda">
                    <i className="fas fa-search"></i>
                    <input 
                        type="text"
                        placeholder="Buscar especie..."
                        onChange={e => guardarBusqueda(e.target.value)}
                    />
                </div>

                { isAdmin && (
                    <Link to={"/especie/crear"} className="btn btn-verde nvo-tipo-btn"> 
                        <i className="fas fa-plus-circle"></i>
                        Nueva Especie
                    </Link>
                )}
            </div>

            <ul className='grid-especies'>
                {especiesFiltradas.map(especie => (
                    <Especie 
                        key={especie._id}
                        especie={especie}
                        isAdmin={isAdmin}
                        guardarConsultar={guardarConsultar}
                    />
                ))}
            </ul>
        </Fragment>
    );
}

export default Especies;