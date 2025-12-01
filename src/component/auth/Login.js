import React, { useState } from 'react';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const navigate = useNavigate();
    const [credenciales, guardarCredenciales] = useState({
        usuario: '',
        contrasena: ''
    });

    const leerDatos = e => {
        guardarCredenciales({
            ...credenciales,
            [e.target.name] : e.target.value
        })
    }
    const iniciarSesion = async (e) => {
        e.preventDefault();

        try {
            const respuesta = await clienteAxios.post('/usuario/login', credenciales);
            const { _id, nombre, tipo } = respuesta.data;
            localStorage.setItem('usuario_activo', JSON.stringify({ _id, nombre, tipo }));

            Swal.fire(
                'Login Correcto',
                'Has iniciado sesión correctamente',
                'success'
            );
            window.location.href = '/';
        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: 'error',
                title: 'Hubo un error',
                text: error.response?.data?.mensaje || 'Error al conectar'
            });
        }
    }

    const cancelar = () => {
        navigate('/');
    }

    return (
        <div className="login">
            <h2>Iniciar Sesión</h2>
            <form onSubmit={iniciarSesion}>
                <div className="campo">
                    <label>Usuario</label>
                    <input 
                        type="text"
                        name="usuario"
                        placeholder="Nombre de Usuario"
                        required
                        onChange={leerDatos}/>
                </div>

                <div className="campo">
                    <label>Password</label>
                    <input 
                        type="password"
                        name="contrasena"
                        placeholder="Password para Iniciar Sesión"
                        required
                        onChange={leerDatos}/>
                </div>

                <input type="submit" value="Iniciar Sesión" className="btn btn-verde btn-block" />

                <button 
                    type="button" 
                    className="btn btn-rojo btn-block" 
                    onClick={cancelar}
                    style={{ marginTop: '1rem' }}>
                    Cancelar
                </button>
            </form>
        </div>
    )
}

export default Login;