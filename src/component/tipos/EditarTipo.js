import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';

const EditarTipo = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [tipo, guardarDatosTipo] = useState({
        nombre: '',
        vista: false
    });

    useEffect(() => {
        const consultarAPI = async () => {
            try {
                const consulta = await clienteAxios.get(`/tipo/consulta/${id}`);
                guardarDatosTipo(consulta.data);
            } catch (error) {
                console.log(error);
            }
        }
        consultarAPI();
    }, [id]);

    const leerInformacion = e => {
        const valor = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        guardarDatosTipo({
            ...tipo,
            [e.target.name]: valor
        });
    }

    const editarTipo = async e => {
        e.preventDefault();

        try {
            await clienteAxios.put(`/tipo/actualizar/${id}`, tipo);

            Swal.fire(
                'Correcto',
                'El tipo se actualizó correctamente',
                'success'
            );

            navigate('/tipos');

        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: 'error',
                title: 'Hubo un error',
                text: 'No se pudo guardar los cambios'
            });
        }
    }

    const cancelar = () => {
        navigate('/tipos');
    }

    return (
        <div className='ficha-cliente'>
            <h2>Editar Tipo</h2>

            <form onSubmit={editarTipo}>
                <legend>Modificar datos del Tipo</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input 
                        type="text"
                        name="nombre"
                        placeholder="Nombre Tipo"
                        onChange={leerInformacion}
                        value={tipo.nombre}
                    />
                </div>

                <div className="campo">
                    <label>Visible:</label>
                    <input 
                        type="checkbox"
                        name="vista"
                        onChange={leerInformacion}
                        checked={tipo.vista}
                        style={{ width: '30px', height: '30px', margin: '0' }}
                    />
                    <span style={{ marginLeft: '1rem', color: '#707070' }}>
                        (Marcar para mostrar al público)
                    </span>
                </div>

                <div className="enviar">
                    <div className="acciones-botones" style={{ display: 'flex', gap: '1rem', width: '100%', justifyContent: 'flex-end' }}>
                        <input 
                            type="submit" 
                            className="btn btn-azul" 
                            value="Aceptar" />
                        <button 
                            type="button" 
                            className="btn btn-rojo"
                            onClick={cancelar}>
                            Cancelar
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default EditarTipo;