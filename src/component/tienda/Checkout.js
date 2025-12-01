import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import clienteAxios from '../../config/axios';
import Swal from 'sweetalert2';

const Checkout = () => {
    
    const navigate = useNavigate();
    const [compraTemp, setCompraTemp] = useState(null);

    const [comprador, guardarComprador] = useState({
        nombre: '',
        ap_paterno: '',
        ap_materno: '',
        direccion: '',
        correo: ''
    });

    useEffect(() => {
        const datos = JSON.parse(localStorage.getItem('compra_temporal'));
        if(!datos || !datos.lotes || datos.lotes.length === 0) {
            navigate('/tienda');
        }
        setCompraTemp(datos);
    }, [navigate]);

    const leerInput = e => {
        guardarComprador({
            ...comprador,
            [e.target.name]: e.target.value
        });
    }

    const confirmarCompra = async (e) => {
        e.preventDefault();

        if(!comprador.nombre || !comprador.correo || !comprador.direccion) {
            Swal.fire('Error', 'Nombre, Correo y Dirección son obligatorios', 'error');
            return;
        }

        try {
            const resComprador = await clienteAxios.post('/comprador/crear', comprador);
            let idComprador;
            
            const consultaC = await clienteAxios.get('/comprador/consulta');
            const compradorEncontrado = consultaC.data.find(c => c.correo === comprador.correo);
            
            if(compradorEncontrado) {
                idComprador = compradorEncontrado._id;
            } else {
                throw new Error("No se pudo registrar el comprador");
            }

            const idsLotes = compraTemp.lotes.map(l => l._id);

            const datosCompra = {
                comprador: idComprador,
                lotes: idsLotes
            };

            const resCompra = await clienteAxios.post('/compra/crear', datosCompra);

            if(resCompra.status === 200) {
                Swal.fire('Compra Exitosa', 'Tu pedido ha sido procesado', 'success');
                localStorage.removeItem('compra_temporal');
                navigate('/');
            }

        } catch (error) {
            console.log(error);
            Swal.fire('Error', 'Hubo un error al procesar la compra', 'error');
        }
    }

    if(!compraTemp) return null;

    return (
        <div className="ficha-cliente">
            <h2>Finalizar Compra</h2>
            <p>Por favor ingresa tus datos para completar el pedido.</p>
            
            <div className="resumen-checkout" style={{backgroundColor: '#e1e1e1', padding: '1rem', marginBottom: '2rem', borderRadius: '5px'}}>
                <h4>Total a Pagar: <span style={{color: 'var(--verde)'}}>${compraTemp.totalCalculado}</span></h4>
                <p>Lotes seleccionados: {compraTemp.lotes.length}</p>
            </div>

            <form onSubmit={confirmarCompra}>
                <legend>Datos del Comprador</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input type="text" name="nombre" onChange={leerInput} required />
                </div>
                <div className="campo">
                    <label>Ap. Paterno:</label>
                    <input type="text" name="ap_paterno" onChange={leerInput} />
                </div>
                <div className="campo">
                    <label>Ap. Materno:</label>
                    <input type="text" name="ap_materno" onChange={leerInput} />
                </div>
                <div className="campo">
                    <label>Correo:</label>
                    <input type="email" name="correo" onChange={leerInput} required />
                </div>
                <div className="campo">
                    <label>Dirección:</label>
                    <input type="text" name="direccion" onChange={leerInput} required />
                </div>

                <div className="enviar">
                    <input type="submit" className="btn btn-verde" value="Confirmar Compra" />
                </div>
            </form>
        </div>
    );
}

export default Checkout;