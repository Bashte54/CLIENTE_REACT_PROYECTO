import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';

const NuevoTipo = () => {
    
    const navigate = useNavigate();
    const [nombre, guardarNombre] = useState('');
    const leerInput = e => {
        guardarNombre(e.target.value);
    }
    const agregarTipo = async e => {
        e.preventDefault();

        if(nombre.trim() === '') {
            Swal.fire({
                icon: 'error',
                title: 'Campo Obligatorio',
                text: 'El nombre del tipo es necesario'
            });
            return;
        }

        try {
            await clienteAxios.post('/tipo/crear', { nombre });

            Swal.fire(
                'Agregado Correctamente',
                'El tipo se creó correctamente',
                'success'
            );

            navigate('/tipos');

        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: 'error',
                title: 'Hubo un error',
                text: 'Hubo un error al intentar agregar el tipo'
            });
        }
    }

    const cancelar = () => {
        navigate('/tipos');
    }

    return (
        <div className='ficha-cliente'>
            <h2>Nuevo Tipo</h2>

            <form onSubmit={agregarTipo}>
                <legend>Llena el campo para crear un nuevo tipo</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input 
                        type="text"
                        placeholder="Nombre Tipo (Ej. Crustáceo)"
                        name="nombre"
                        onChange={leerInput}/>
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

export default NuevoTipo;