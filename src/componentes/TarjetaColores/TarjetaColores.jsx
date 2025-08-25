import "./TarjetaColores.css";

function TarjetaColores(){

    const color1 = "Azul";
    const color2 = "Blanco";
    const color3 = "Gris";

    return (
        <div className="card-container">
        <h2>Colores</h2>
        <div className="caja-principal">
          <div className="caja">
            <div className="caja-azul"></div>
            <p>{color1}</p>
          </div>
          <div className="caja">
            <div className="caja-blanca"></div>
            <p>{color2}</p>
          </div>
          <div className="caja">
            <div className="caja-gris"></div>
            <p>{color3}</p>
          </div>
        </div>
      </div>
    )
}

export default TarjetaColores;