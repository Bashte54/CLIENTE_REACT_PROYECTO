import React from 'react';

const LoteVenta = ({ lote, seleccionarLote, estaSeleccionado }) => {
    
    const {especie, kilos, precio_kilo_final, precio_final_venta, fecha } = lote;

    const fechaFormateada = new Date(fecha).toLocaleDateString('es-ES', {
        year: 'numeric', month: 'short', day: 'numeric'
    });

    const claseSeleccionado = estaSeleccionado ? 'lote-seleccionado' : '';

    return (
        <li className={`card-tipo card-venta ${claseSeleccionado}`} onClick={() => seleccionarLote(lote)}>
            <div className="card-header-venta">
                { especie && especie.imagen ? (
                    <img src={especie.imagen} alt={especie.nombre} className="img-venta" />
                ) : (
                    <div className="sin-foto-venta">
                        <i className="fas fa-fish"></i>
                    </div>
                )}
                <div className="titulo-venta">
                    <h4>{especie ? especie.nombre : 'Producto'}</h4>
                    <span>{fechaFormateada}</span>
                </div>
            </div>

            <div className="card-body-venta">
                <p><i className="fas fa-weight-hanging"></i> {kilos} kg</p>
                <p><i className="fas fa-tag"></i> ${precio_kilo_final} /kg</p>
                <p className="precio-total-venta">Total: ${precio_final_venta}</p>
            </div>

            <div className="card-footer-venta">
                {estaSeleccionado ? (
                    <button type="button" className="btn-seleccionar quitar">
                        <i className="fas fa-minus-circle"></i> Quitar
                    </button>
                ) : (
                    <button type="button" className="btn-seleccionar agregar">
                        <i className="fas fa-cart-plus"></i> Agregar
                    </button>
                )}
            </div>
        </li>
    );
}

export default LoteVenta;