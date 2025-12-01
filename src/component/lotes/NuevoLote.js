import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';

const NuevoLote = () => {
    
    const navigate = useNavigate();

    const [lote, guardarLote] = useState({
        especie: '',
        kilos: '',
        num_cajas: '',
        precio_kilo_salida: '',
        precio_kilo_final: '',
        fecha: new Date().toISOString().slice(0, 10)
    });

    const [especies, guardarEspecies] = useState([]);

    useEffect(() => {
        const consultarEspecies = async () => {
            try {
                const resultado = await clienteAxios.get('/especie/consulta');
                guardarEspecies(resultado.data);
            } catch (error) {
                console.log(error);
            }
        }
        consultarEspecies();
    }, []);

    const leerInput = e => {
        guardarLote({
            ...lote,
            [e.target.name]: e.target.value
        });
    }

    const agregarLote = async e => {
        e.preventDefault();

        if(!lote.especie || !lote.kilos || !lote.precio_kilo_salida || !lote.precio_kilo_final) {
            Swal.fire({
                icon: 'error', 
                title: 'Faltan datos', 
                text: 'Especie, Kilos y Precios son obligatorios'
            });
            return;
        }

        try {
            await clienteAxios.post('/lote/crear', lote);
            Swal.fire('Agregado Correctamente', 'El lote se creó correctamente', 'success');
            navigate('/lotes');
        } catch (error) {
            console.log(error);
            Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudo crear el lote' });
        }
    }

    return (
        <div className='ficha-cliente'>
            <h2>Nuevo Lote</h2>
            <form onSubmit={agregarLote}>
                <legend>Registrar entrada de Lote</legend>

                <div className="campo">
                    <label>Especie:</label>
                    <select name="especie" onChange={leerInput}>
                        <option value="">-- Seleccione Especie --</option>
                        {especies.map(esp => (
                            <option key={esp._id} value={esp._id}>{esp.nombre}</option>
                        ))}
                    </select>
                </div>

                <div className="campo">
                    <label>Kilos:</label>
                    <input type="number" step="0.01" name="kilos" placeholder="Ej. 50.5" onChange={leerInput}/>
                </div>

                <div className="campo">
                    <label>Cajas:</label>
                    <input type="number" name="num_cajas" placeholder="Ej. 10" onChange={leerInput}/>
                </div>

                <div className="campo">
                    <label>Precio por kilo Salida:</label>
                    <input type="number" step="0.01" name="precio_kilo_salida" placeholder="Ej. 10" onChange={leerInput}/>
                </div>

                <div className="campo">
                    <label>Precio por kilo venta:</label>
                    <input type="number" step="0.01" name="precio_kilo_final" placeholder="Ej. 10" onChange={leerInput}/>
                </div>
                
                <div className="campo">
                    <label>Fecha:</label>
                    <input type="date" name="fecha" value={lote.fecha} onChange={leerInput}/>
                </div>

                <div className="enviar">
                    <div className="acciones-botones" style={{ display: 'flex', gap: '1rem', width: '100%', justifyContent: 'flex-end' }}>
                        <input type="submit" className="btn btn-azul" value="Aceptar" />
                        <button type="button" className="btn btn-rojo" onClick={() => navigate('/lotes')}>Cancelar</button>
                    </div>
                </div>
            </form>
        </div>
    );
}
export default NuevoLote;