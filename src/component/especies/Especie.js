import React from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';

const Especie = ({ especie, guardarConsultar, isAdmin }) => {
    
    const { _id, nombre, vista, imagen, tipo } = especie;

    const eliminarEspecie = id => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: "Una especie eliminada no se puede recuperar (se ocultará de la vista)",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Sí, eliminar!",
            cancelButtonText: "Cancelar"
        }).then((result) => {
            if (result.isConfirmed) {
                clienteAxios.delete(`/especie/eliminar/${id}`)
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
                
                {/* LOGICA DE IMAGEN O RECUADRO GRIS */}
                { imagen ? (
                    <img src={imagen} alt={nombre} className="card-imagen-top" />
                ) : (
                    <div className="sin-foto-placeholder">
                        <i className="fas fa-camera" style={{marginRight: '1rem'}}></i> Sin Foto
                    </div>
                )}
                
                <h3 className="titulo-tipo" style={{marginTop: '1rem'}}>
                    {nombre}
                </h3>
            </div>

            <div className="card-body">
                <p className="texto-accion" style={{ fontSize: '1.4rem' }}>
                    <i className="fas fa-tag"></i> Tipo: <strong>{tipo ? tipo.nombre : 'Sin Tipo'}</strong>
                </p>
            </div>

            { isAdmin && (
                <div className="card-actions">
                    <Link to={`/especie/editar/${_id}`} className="btn-icon btn-azul">
                        <i className="fas fa-pen"></i>
                    </Link>
                    
                    { vista && (
                        <button 
                            type="button" 
                            className="btn-icon btn-rojo"
                            onClick={() => eliminarEspecie(_id)}
                        >
                            <i className="fas fa-trash"></i>
                        </button>
                    )}
                </div>
            )}
        </li>
    );
}

export default Especie;