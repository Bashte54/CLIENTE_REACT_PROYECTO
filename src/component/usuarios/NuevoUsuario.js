import React, { useState } from 'react';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';
import { useNavigate } from 'react-router-dom';

const NuevoUsuario = () => {

    const navigate = useNavigate();

    const [usuario, guardarUsuario] = useState({
        usuario: '',
        correo: '',
        contrasena: ''
    });

    const [esAdmin, guardarEsAdmin] = useState(false);

    const leerDatos = e => {
        guardarUsuario({
            ...usuario,
            [e.target.name]: e.target.value
        });
    }

    const agregarUsuario = async e => {
        e.preventDefault();

        const nuevoUsuario = {
            ...usuario,
            tipo: esAdmin ? 'admin' : 'tienda'
        }

        try {
            await clienteAxios.post('/usuario/crear', nuevoUsuario);
            Swal.fire(
                'Agregado Correctamente',
                'El usuario se creó correctamente',
                'success'
            );
            navigate('/');
        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: 'error',
                title: 'Hubo un error',
                text: 'Hubo un error al crear el usuario'
            });
        }
    }
    return (
        <div className='ficha-cliente'>
            <h2>Nuevo Usuario</h2>

            <form onSubmit={agregarUsuario}>
                <legend>Llena todos los campos</legend>

                <div className="campo">
                    <label>Nombre Usuario:</label>
                    <input 
                        type="text" 
                        placeholder="Nombre de usuario" 
                        name="usuario"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Correo:</label>
                    <input 
                        type="email" 
                        placeholder="Email del usuario" 
                        name="correo"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Contraseña:</label>
                    <input 
                        type="password" 
                        placeholder="Password" 
                        name="contrasena"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Administrador</label>
                    <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                        <input 
                            type="checkbox" 
                            name="esAdmin"
                            checked={esAdmin}
                            onChange={() => guardarEsAdmin(!esAdmin)}
                            style={{ margin: 0, width: '20px', height: '20px' }}
                        />
                        <span style={{ marginLeft: '1rem', color: '#666' }}>
                            (Marcado = Admin)
                        </span>
                    </div>
                </div>

                <div className="enviar">
                    <input 
                        type="submit" 
                        className="btn btn-azul" 
                        value="Agregar Usuario" 
                    />
                </div>
            </form>
        </div>
    );
}

export default NuevoUsuario;