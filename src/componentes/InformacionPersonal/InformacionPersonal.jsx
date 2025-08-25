import imagenPerfil from "../../img/perfil.png"

function InformacionPersonal() {

  const nombre = "Javier Matamoros García";
  const profesion = "Ingeniero en Sistemas";
  const universidad = "Universidad Internacional de las Americas";
  const puesto = "Analista y desarrollador de sistemas";
  const empresa = "COSEVI";

  return (
      <div className="card-container">
        <h2>Información personal</h2>
        <img src={imagenPerfil} alt="Foto del perfil" className="imagen-perfil" />
        <h3>{nombre}</h3>
        <p>{profesion}</p>
        <p>{universidad}</p>
        <p>{puesto}</p>
        <p>{empresa}</p>
      </div>
  );

}

export default InformacionPersonal;