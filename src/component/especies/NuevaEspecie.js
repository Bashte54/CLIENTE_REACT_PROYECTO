import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';

const NuevaEspecie = () => {
    
    const navigate = useNavigate();

    const [especie, guardarEspecie] = useState({
        nombre: '',
        tipo: '',
        imagen: ''
    });

    const [tipos, guardarTipos] = useState([]);

    useEffect(() => {
        const consultarTipos = async () => {
            try {
                const resultado = await clienteAxios.get('/tipo/consulta');
                guardarTipos(resultado.data);
            } catch (error) {
                console.log(error);
            }
        }
        consultarTipos();
    }, []);

    const leerInput = e => {
        guardarEspecie({
            ...especie,
            [e.target.name]: e.target.value
        });
    }

    const agregarEspecie = async e => {
        e.preventDefault();
        if(especie.nombre.trim() === '' || especie.tipo.trim() === '') {
            Swal.fire({
                icon: 'error',
                title: 'Campos Obligatorios',
                text: 'El nombre y el tipo son obligatorios'
            });
            return;
        }
        try {
            await clienteAxios.post('/especie/crear', especie);

            Swal.fire(
                'Agregado Correctamente',
                'La especie se creó correctamente',
                'success'
            );
            navigate('/especies');

        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: 'error',
                title: 'Hubo un error',
                text: 'Hubo un error al intentar agregar la especie'
            });
        }
    }

    const cancelar = () => {
        navigate('/especies');
    }

    return (
        <div className='ficha-cliente'>
            <h2>Nueva Especie</h2>

            <form onSubmit={agregarEspecie}>
                <legend>Registrar nueva especie</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input 
                        type="text"
                        placeholder="Nombre Especie (Ej. Camarón Azul)"
                        name="nombre"
                        onChange={leerInput}
                    />
                </div>

                <div className="campo">
                    <label>Tipo:</label>
                    <select name="tipo" onChange={leerInput}>
                        <option value="">-- Seleccione un Tipo --</option>
                        {tipos.map(tipo => (
                            <option key={tipo._id} value={tipo._id}>{tipo.nombre}</option>
                        ))}
                    </select>
                </div>

                <div className="campo">
                    <label>Imagen (URL):</label>
                    <input 
                        type="text"
                        placeholder="http://ejemplo.com/imagen.jpg"
                        name="imagen"
                        onChange={leerInput}
                    />
                </div>

                <div className="enviar">
                    <div className="acciones-botones" style={{ display: 'flex', gap: '1rem', width: '100%', justifyContent: 'flex-end' }}>
                        <input type="submit" className="btn btn-azul" value="Aceptar" />
                        <button type="button" className="btn btn-rojo" onClick={cancelar}>Cancelar</button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default NuevaEspecie;