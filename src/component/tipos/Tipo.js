import React from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';

const Tipo = ({ tipo, guardarConsultar, isAdmin }) => {
    
    const { _id, nombre, vista } = tipo;

    const eliminarTipo = id => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: "Un tipo eliminado no se puede recuperar (se ocultará de la vista)",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Sí, eliminar!",
            cancelButtonText: "Cancelar"
        }).then((result) => {
            if (result.isConfirmed) {
                clienteAxios.delete(`/tipo/eliminar/${id}`)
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
                <Link to={`/lotes/tipo/${_id}`} className="titulo-tipo">
                    {nombre}
                </Link>
            </div>

            <div className="card-body">
                <p className="texto-accion">
                    <i className="fas fa-box-open"></i> Ver Lotes
                </p>
            </div>

            {/* Acciones exclusivas de ADMIN */}
            { isAdmin && (
                <div className="card-actions">
                    <Link to={`/tipo/editar/${_id}`} className="btn-icon btn-azul">
                        <i className="fas fa-pen"></i>
                    </Link>
                    
                    { vista && (
                        <button 
                            type="button" 
                            className="btn-icon btn-rojo"
                            onClick={() => eliminarTipo(_id)}
                        >
                            <i className="fas fa-trash"></i>
                        </button>
                    )}
                </div>
            )}
        </li>
    );
}

export default Tipo;