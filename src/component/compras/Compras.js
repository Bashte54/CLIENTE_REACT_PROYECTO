import React, { useState, useEffect, Fragment } from 'react';
import clienteAxios from '../../config/axios';
import Swal from 'sweetalert2';

const Compras = () => {

    const [fechaBusqueda, guardarFechaBusqueda] = useState(new Date().toISOString().split('T')[0]);
    const [compras, guardarCompras] = useState([]);
    const [busqueda, guardarBusqueda] = useState('');

    const buscarVentasPorFecha = async () => {
        try {
            const resultado = await clienteAxios.get(`/compra/consulta-fecha`, {
                params: {
                    fecha: fechaBusqueda
                }
            });
            guardarCompras(resultado.data);
        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Hubo un error al buscar las ventas'
            });
        }
    };

    useEffect(() => {
        buscarVentasPorFecha();
    }, []);

    const formatearNombre = (comprador) => {
        if (!comprador) return 'Cliente Eliminado';
        const { nombre, ap_paterno, ap_materno } = comprador;
        return `${nombre} ${ap_paterno} ${ap_materno || ''}`.trim();
    };

    const formatearDescripcionLotes = (listaLotes) => {
        if (!listaLotes || listaLotes.length === 0) return 'Sin detalles';
        
        return listaLotes.map((lote, index) => (
            <div key={index} style={{ marginBottom: '5px', borderBottom: '1px solid #eee' }}>
                <span style={{ fontWeight: 'bold' }}>{lote.especie?.nombre || 'Especie??'}</span>: 
                {' '}{lote.kilos}kg 
                {' - '}<span style={{ color: 'green' }}>${lote.precio_final_venta}</span>
            </div>
        ));
    };

    const comprasFiltradas = compras.filter(compra => {
        const nombreCliente = formatearNombre(compra.comprador).toLowerCase();
        return nombreCliente.includes(busqueda.toLowerCase());
    });

    return (
        <Fragment>
            <h2>Reporte de Ventas por Fecha</h2>

            <div className="barra-filtros">
                
                <div className="grupo-input">
                    <label>Fecha:</label>
                    <input 
                        type="date"
                        value={fechaBusqueda}
                        onChange={e => guardarFechaBusqueda(e.target.value)}
                    />
                </div>

                <div className="grupo-input busqueda-container">
                    <label>Filtrar por Cliente:</label>
                    <div className="input-con-icono">
                        <i className="fas fa-search"></i>
                        <input 
                            type="text"
                            placeholder="Buscar por nombre..."
                            value={busqueda}
                            onChange={e => guardarBusqueda(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grupo-boton">
                    <button 
                        type="button" 
                        className="btn btn-azul" 
                        onClick={buscarVentasPorFecha}
                    >
                        <i className="fas fa-search"></i> Consultar
                    </button>
                </div>
            </div>

            {compras.length === 0 ? (
                <p className="mensaje-vacio">No hay ventas registradas en esta fecha.</p>
            ) : comprasFiltradas.length === 0 ? (
                <p className="mensaje-vacio">No se encontraron clientes con ese nombre.</p>
            ) : (
                <div className="contenedor-tabla">
                    <table className="tabla-contactos">
                        <thead>
                            <tr>
                                <th>Comprador</th>
                                <th>Descripción de Lotes</th>
                                <th style={{ textAlign: 'right' }}>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comprasFiltradas.map(compra => (
                                <tr key={compra._id}>
                                    <td style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>
                                        {formatearNombre(compra.comprador)}
                                    </td>
                                    <td>
                                        {formatearDescripcionLotes(compra.lotes)}
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <span className="etiqueta-precio">
                                            $ {compra.precio_total?.toFixed(2)}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </Fragment>
    );
}

export default Compras;