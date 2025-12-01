import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';

const EditarLote = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [lote, guardarDatosLote] = useState({
        especie: '',
        kilos: '',
        num_cajas: '',
        precio_kilo_salida: '',
        precio_kilo_final: '',
        fecha: '',
        vista: false
    });

    const [especies, guardarEspecies] = useState([]);

    useEffect(() => {
        const consultarAPI = async () => {
            try {
                const consultaLote = await clienteAxios.get(`/lote/consulta/${id}`);
                const datos = consultaLote.data;
                if(datos.fecha) {
                    datos.fecha = datos.fecha.split('T')[0];
                }

                if (datos.especie && datos.especie._id) {
                    datos.especie = datos.especie._id;
                }

                guardarDatosLote(datos);

                const consultaEspecies = await clienteAxios.get('/especie/consulta');
                guardarEspecies(consultaEspecies.data);

            } catch (error) {
                console.log(error);
            }
        }
        consultarAPI();
    }, [id]);

    const leerInformacion = e => {
        const valor = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        guardarDatosLote({
            ...lote,
            [e.target.name]: valor
        });
    }

    const editarLote = async e => {
        e.preventDefault();

        try {
            await clienteAxios.put(`/lote/actualizar/${id}`, lote);

            Swal.fire(
                'Correcto',
                'El lote se actualizó correctamente',
                'success'
            );
            navigate('/lotes');

        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: 'error',
                title: 'Hubo un error',
                text: 'No se pudo guardar los cambios'
            });
        }
    }

    return (
        <div className='ficha-cliente'>
            <h2>Editar Lote</h2>

            <form onSubmit={editarLote}>
                <legend>Modificar datos del Lote</legend>

                <div className="campo">
                    <label>Especie:</label>
                    <select name="especie" onChange={leerInformacion} value={lote.especie}>
                        <option value="">-- Seleccione Especie --</option>
                        {especies.map(esp => (
                            <option key={esp._id} value={esp._id}>{esp.nombre}</option>
                        ))}
                    </select>
                </div>

                <div className="campo">
                    <label>Kilos:</label>
                    <input 
                        type="number" 
                        step="0.01" 
                        name="kilos" 
                        value={lote.kilos} 
                        onChange={leerInformacion}
                    />
                </div>

                <div className="campo">
                    <label>Cajas:</label>
                    <input 
                        type="number" 
                        name="num_cajas" 
                        value={lote.num_cajas} 
                        onChange={leerInformacion}
                    />
                </div>

                <div className="campo">
                    <label>Precio por kilo Salida:</label>
                    <input 
                        type="number" 
                        step="0.01" 
                        name="precio_kilo_salida" 
                        value={lote.precio_kilo_salida} 
                        onChange={leerInformacion}
                    />
                </div>

                <div className="campo">
                    <label>Precio por kilo venta:</label>
                    <input 
                        type="number" 
                        step="0.01" 
                        name="precio_kilo_final" 
                        value={lote.precio_kilo_final} 
                        onChange={leerInformacion}
                    />
                </div>
                
                <div className="campo">
                    <label>Fecha:</label>
                    <input 
                        type="date" 
                        name="fecha" 
                        value={lote.fecha} 
                        onChange={leerInformacion}
                    />
                </div>

                <div className="campo" style={{ justifyContent: 'flex-start' }}>
                    <label>Visible:</label>
                    <input 
                        type="checkbox"
                        name="vista"
                        onChange={leerInformacion}
                        checked={lote.vista}
                        style={{ width: '30px', height: '30px', margin: '0', flex: 'none' }}
                    />
                    <span style={{ marginLeft: '1rem', color: '#707070' }}>(Público)</span>
                </div>

                <div className="enviar">
                    <div className="acciones-botones" style={{ display: 'flex', gap: '1rem', width: '100%', justifyContent: 'flex-end' }}>
                        <input type="submit" className="btn btn-azul" value="Guardar Cambios" />
                        <button type="button" className="btn btn-rojo" onClick={() => navigate('/lotes')}>Cancelar</button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default EditarLote;