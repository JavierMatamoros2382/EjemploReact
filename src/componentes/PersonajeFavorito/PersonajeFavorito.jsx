import imagenPersonaje from "../../img/imagen-batman.jpg"

function PersonajeFavorito() {
  const personaje = "Batman";
  const historia = "Batman es uno de los superhéroes más icónicos de la cultura popular y del universo de DC Comics. Lo que distingue a Batman de muchos otros héroes es que no posee superpoderes. Su fuerza radica en su intelecto, su entrenamiento físico y su inquebrantable disciplina.";

  return (
    <>
      <div className="card-container">
        <h2>Personaje favorito</h2>
        <img src={imagenPersonaje} alt="Foto del perfil" className="imagen-favorito" />
        <h3>{personaje}</h3>
        <p>{historia}</p>
      </div>
    </>
  );
}

export default PersonajeFavorito;