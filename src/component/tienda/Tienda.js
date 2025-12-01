import React, { useEffect, useState, Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import clienteAxios from '../../config/axios';
import LoteVenta from './LoteVenta';
import Swal from 'sweetalert2';

const Tienda = () => {

    const navigate = useNavigate();
    const [lotes, guardarLotes] = useState([]);
    const [carrito, guardarCarrito] = useState([]);
    const [total, guardarTotal] = useState(0);

    useEffect(() => {
        const consultarAPI = async () => {
            try {
                const resultado = await clienteAxios.get('/lote/consulta');
                guardarLotes(resultado.data);
            } catch (error) {
                console.log(error);
            }
        }
        consultarAPI();
    }, []);

    useEffect(() => {
        const nuevoTotal = carrito.reduce((acc, item) => acc + (item.precio_final_venta || 0), 0);
        guardarTotal(nuevoTotal);
    }, [carrito]);

    const toggleCarrito = (lote) => {
        const existe = carrito.some(item => item._id === lote._id);
        if (existe) {
            const nuevoCarrito = carrito.filter(item => item._id !== lote._id);
            guardarCarrito(nuevoCarrito);
        } else {
            guardarCarrito([...carrito, lote]);
        }
    }

    const procederCompra = () => {
        if(carrito.length === 0) {
            Swal.fire('Carrito Vacío', 'Selecciona al menos un lote', 'warning');
            return;
        }

        const datosCompra = {
            lotes: carrito,
            totalCalculado: total
        };
        localStorage.setItem('compra_temporal', JSON.stringify(datosCompra));
        
        navigate('/checkout');
    }

    return (
        <Fragment>
            <h2>Catálogo de Disponibles</h2>

            <div className="contenedor-tienda">

                <div className="listado-venta">
                    {lotes.length === 0 ? (
                        <p>No hay lotes disponibles en este momento.</p>
                    ) : (
                        <ul className="grid-venta">
                            {lotes.map(lote => (
                                <LoteVenta 
                                    key={lote._id}
                                    lote={lote}
                                    seleccionarLote={toggleCarrito}
                                    estaSeleccionado={carrito.some(item => item._id === lote._id)}
                                />
                            ))}
                        </ul>
                    )}
                </div>

                <aside className="resumen-compra">
                    <h3>Resumen</h3>
                    <div className="items-resumen">
                        {carrito.length === 0 ? (
                            <p className="carrito-vacio">Selecciona lotes para comprar</p>
                        ) : (
                            <ul>
                                {carrito.map(item => (
                                    <li key={item._id}>
                                        <span>{item.especie.nombre} ({item.kilos}kg)</span>
                                        <span className="precio">${item.precio_final_venta}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    
                    <div className="total-compra">
                        <p>Total Estimado:</p>
                        <span>${total.toFixed(2)}</span>
                    </div>

                    <button 
                        type="button" 
                        className="btn btn-verde btn-block"
                        onClick={procederCompra}
                        disabled={carrito.length === 0}
                    >
                        Comprar Ahora <i className="fas fa-chevron-right"></i>
                    </button>
                </aside>
            </div>
        </Fragment>
    );
}

export default Tienda;