import React, { Fragment } from "react";

import Header from "./component/layout/Header"
import Navegacion from "./component/layout/Navegacion"
import Inicio from "./component/layout/Inicio"

import Login from "./component/auth/Login";

import { BrowserRouter,Route,Routes,useLocation } from "react-router-dom";

import Tipos from "./component/tipos/Tipos";
import NuevoTipo from "./component/tipos/NuevoTipo";
import EditarTipo from "./component/tipos/EditarTipo";

import Especies from "./component/especies/Especies";
import NuevaEspecie from "./component/especies/NuevaEspecie";
import EditarEspecie from "./component/especies/EditarEspecie";

import Lotes from "./component/lotes/Lotes";
import NuevoLote from "./component/lotes/NuevoLote";
import EditarLote from "./component/lotes/EditarLote";

import Tienda from "./component/tienda/Tienda";
import Checkout from "./component/tienda/Checkout";

import Compras from "./component/compras/Compras";

import NuevoUsuario from "./component/usuarios/NuevoUsuario";

// Creamos un componente interno para poder usar el hook useLocation
const ContenidoPrincipal = () => {
    
    const location = useLocation();
    
    // Detectar si estamos en login
    const esLogin = location.pathname === '/iniciar-sesion';

    return (
        <Fragment>
            <Header/>
            
            {/* Si es login quitamos la clase grid para que se centre solo */}
            <div className={`contenedor contenido-principal ${!esLogin ? 'grid' : ''}`}>
                
                {/* Solo mostramos Navegacion si NO es login */}
                { !esLogin && <Navegacion/> }

                {/* Si es login, no usamos col-9, usamos ancho completo */}
                <main className={`caja-contenido ${!esLogin ? 'col-9' : ''}`}>  
                    <Routes>  
                        <Route path='/' element={<Inicio />} /> 
                        <Route path='/iniciar-sesion' element={<Login />} />
                        <Route path='/tipos' element={<Tipos />} />
                        <Route path="/tipo/crear" element={<NuevoTipo/>} />
                        <Route path="/tipo/editar/:id" element={<EditarTipo/>} />

                        <Route path='/especies' element={<Especies />} />
                        <Route path="/especie/crear" element={<NuevaEspecie/>} />
                        <Route path="/especie/editar/:id" element={<EditarEspecie/>} />

                        <Route path='/lotes' element={<Lotes />} />
                        <Route path="/lotes/nuevo" element={<NuevoLote/>} />
                        <Route path="/lotes/editar/:id" element={<EditarLote/>} />

                        <Route path='/tienda' element={<Tienda />} />
                        <Route path='/checkout' element={<Checkout />} />

                        <Route path='/compras/reporte' element={<Compras />} />

                        <Route path='/usuario/nuevo' element={<NuevoUsuario />} />
                    </Routes>
                </main>
            </div>
        </Fragment>
    );
}

function App(){
  return (
    <BrowserRouter forceRefresh={true}>  
       <ContenidoPrincipal />
    </BrowserRouter>
  );
}

export default App


