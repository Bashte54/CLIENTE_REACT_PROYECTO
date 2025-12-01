import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';

const EditarEspecie = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [especie, guardarDatosEspecie] = useState({
        nombre: '',
        tipo: '',
        imagen: '',
        vista: false
    });

    const [tipos, guardarTipos] = useState([]);

    useEffect(() => {
        const consultarAPI = async () => {
            try {
                const consultaEspecie = await clienteAxios.get(`/especie/consulta/${id}`);
                const datos = consultaEspecie.data;
                if (datos.tipo && datos.tipo._id) {
                    datos.tipo = datos.tipo._id;
                }
                guardarDatosEspecie(datos);

                const consultaTipos = await clienteAxios.get('/tipo/consulta');
                guardarTipos(consultaTipos.data);

            } catch (error) {
                console.log(error);
            }
        }
        consultarAPI();
    }, [id]);

    const leerInformacion = e => {
        const valor = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        guardarDatosEspecie({
            ...especie,
            [e.target.name]: valor
        });
    }

    const editarEspecie = async e => {
        e.preventDefault();

        try {
            await clienteAxios.put(`/especie/actualizar/${id}`, especie);

            Swal.fire(
                'Correcto',
                'La especie se actualizó correctamente',
                'success'
            );
            navigate('/especies');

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
        navigate('/especies');
    }

    return (
        <div className='ficha-cliente'>
            <h2>Editar Especie</h2>

            <form onSubmit={editarEspecie}>
                <legend>Modificar datos de la Especie</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input 
                        type="text"
                        name="nombre"
                        onChange={leerInformacion}
                        value={especie.nombre}
                    />
                </div>

                <div className="campo">
                    <label>Tipo:</label>
                    <select name="tipo" onChange={leerInformacion} value={especie.tipo}>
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
                        name="imagen"
                        onChange={leerInformacion}
                        value={especie.imagen}
                    />
                </div>

                <div className="campo">
                    <label>Visible:</label>
                    <input 
                        type="checkbox"
                        name="vista"
                        onChange={leerInformacion}
                        checked={especie.vista}
                        style={{ width: '30px', height: '30px', margin: '0' }}
                    />
                    <span style={{ marginLeft: '1rem', color: '#707070' }}>(Público)</span>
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

export default EditarEspecie;