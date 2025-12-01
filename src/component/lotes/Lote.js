import React from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';

const Lote = ({ lote, guardarConsultar, isAdmin }) => {
    
    const { 
        _id, 
        especie, 
        kilos, 
        num_cajas, 
        precio_kilo_salida,
        precio_final,
        precio_kilo_final,
        precio_final_venta,
        fecha,
        vista 
    } = lote;

    const fechaFormateada = new Date(fecha).toLocaleDateString('es-ES', {
        year: 'numeric', month: 'long', day: 'numeric'
    });

    const eliminarLote = id => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: "Un lote eliminado no se puede recuperar (se ocultará de la vista)",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Sí, eliminar!",
            cancelButtonText: "Cancelar"
        }).then((result) => {
            if (result.isConfirmed) {
                clienteAxios.delete(`/lote/eliminar/${id}`)
                    .then(res => {
                        Swal.fire('Eliminado!', res.data.mensaje, 'success');
                        guardarConsultar(true);
                    })
                    .catch(error => {
                        console.log(error);
                        Swal.fire({ icon: 'error', title: 'Hubo un error', text: 'No se pudo eliminar' });
                    });
            }
        });
    }

    const claseEstado = !vista ? 'tipo-oculto' : '';

    return (
        <li className={`card-tipo ${claseEstado}`}>
            <div className="card-header">
                { !vista && <i className="fas fa-eye-slash icono-estado" title="Oculto al público"></i> }
                
                { especie && especie.imagen ? (
                    <img src={especie.imagen} alt={especie.nombre} className="card-imagen-top" />
                ) : (
                    <div className="sin-foto-placeholder">
                        <i className="fas fa-box-open" style={{marginRight: '1rem'}}></i> 
                        {especie ? especie.nombre : 'Sin Especie'}
                    </div>
                )}
                
                <h3 className="titulo-tipo" style={{marginTop: '1rem'}}>
                    {especie ? especie.nombre : 'Lote Desconocido'}
                </h3>
                <span style={{color: 'white', fontSize: '1.2rem'}}>{fechaFormateada}</span>
            </div>

            <div className="card-body" style={{ flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-start', textAlign: 'left' }}>
                
                <p className="texto-accion" style={{ fontSize: '1.4rem', margin: 0 }}>
                    <i className="fas fa-weight-hanging" style={{width: '20px'}}></i> 
                    Kilos: <strong>{kilos} kg</strong>
                </p>
                <p className="texto-accion" style={{ fontSize: '1.4rem', margin: 0 }}>
                    <i className="fas fa-boxes" style={{width: '20px'}}></i> 
                    Cajas: <strong>{num_cajas}</strong>
                </p>

                <hr style={{width: '100%', border: '0', borderTop: '1px solid #eee', margin: '0.5rem 0'}}/>

                <p className="texto-accion" style={{ fontSize: '1.4rem', margin: 0 }}>
                    <i className="fas fa-tag" style={{width: '20px', color: '#707070'}}></i> 
                    Costo de Kilo en salida: <strong>${precio_kilo_salida}</strong>
                </p>
                <p className="texto-accion" style={{ fontSize: '1.4rem', margin: 0 }}>
                    <i className="fas fa-coins" style={{width: '20px', color: '#707070'}}></i> 
                    Costo Total: <strong>${precio_final}</strong>
                </p>

                <hr style={{width: '100%', border: '0', borderTop: '1px solid #eee', margin: '0.5rem 0'}}/>

                <p className="texto-accion" style={{ fontSize: '1.4rem', margin: 0, color: 'var(--azul)' }}>
                    <i className="fas fa-tag" style={{width: '20px'}}></i> 
                    Venta por kilo: <strong>${precio_kilo_final}</strong>
                </p>
                <p className="texto-accion" style={{ fontSize: '1.4rem', margin: 0, color: 'var(--verde)' }}>
                    <i className="fas fa-money-bill-wave" style={{width: '20px'}}></i> 
                    Venta Total: <strong>${precio_final_venta}</strong>
                </p>

            </div>

            { isAdmin && (
                <div className="card-actions">
                    <Link to={`/lotes/editar/${_id}`} className="btn-icon btn-azul">
                        <i className="fas fa-pen"></i>
                    </Link>
                    
                    { vista && (
                        <button 
                            type="button" 
                            className="btn-icon btn-rojo"
                            onClick={() => eliminarLote(_id)}
                        >
                            <i className="fas fa-trash"></i>
                        </button>
                    )}
                </div>
            )}
        </li>
    );
}

export default Lote;