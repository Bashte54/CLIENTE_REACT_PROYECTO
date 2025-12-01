import React from 'react';

const Inicio = () => {
    return (
        <div className="inicio-container">
            <div className="hero-banner">
                <h2>Los Mariscos más Frescos de Veracruz</h2>
                <img 
                    src="https://imgs.search.brave.com/OMafHkzdizesmkKwjgWstic9XbtxYlVV98WKNgiXlRw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9wZXNj/YWRvcy1mcmVzY29z/LXktbWFyaXNjb3Mt/ODc4ODQyMTQuanBn" 
                    alt="Pescados y Mariscos Frescos" 
                    className="imagen-principal"
                />
            </div>

            <div className="contenido-inicio">
                <h3>Sobre Nosotros</h3>
                <p>
                    Bienvenido a nuestra plataforma líder en la distribución de productos del mar.
                    nos dedicamos a conectar a los pescadores  
                    con los mejores restaurantes y hogares. Garantizando frescura y calidad.
                </p>

                <div className="bloques-info">
                    <div className="bloque">
                        <h3><i className="fas fa-truck"></i> Envíos Rápidos</h3>
                        <p>Del mar a tu mesa en menos de 24 horas garantizadas.</p>
                    </div>
                    <div className="bloque">
                        <h3><i className="fas fa-fish"></i> Calidad Premium</h3>
                        <p>Certificación de calidad en todos nuestros filetes y mariscos.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Inicio;