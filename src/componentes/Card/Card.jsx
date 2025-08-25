function Card({titulo, imagen1, opcion1, imagen2, opcion2, imagen3, opcion3}) {

  return (
    <div className="card-container">
      <h2>{titulo}</h2>
      <div className="caja-principal">
        <div className="caja">
          <img src={imagen1} alt="" className="imagen-favorito" />
          <p>{opcion1}</p>
        </div>
        <div className="caja">
          <img src={imagen2} alt="" className="imagen-favorito" />
          <p>{opcion2}</p>
        </div>
        <div className="caja">
          <img src={imagen3} alt="" className="imagen-favorito" />
          <p>{opcion3}</p>
        </div>
      </div>
    </div>
  );
}

export default Card;