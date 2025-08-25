import "./App.css";
import imagenPasatiempo1 from "./img/jugandoHijo.png";
import imagenPasatiempo2 from "./img/television.png";
import imagenPasatiempo3 from "./img/chess.png";
import imagenComida1 from "./img/hamburguesa.jpg";
import imagenComida2 from "./img/pizza.jpg";
import imagenComida3 from "./img/pasta.jpg";
import imagenCarro1 from "./img/G-Class.jpg";
import imagenCarro2 from "./img/prado.jpg";
import imagenCarro3 from "./img/Ferrari.jpg";

import InformacionPersonal from "./componentes/InformacionPersonal/InformacionPersonal";
import Card from "./componentes/Card/Card";
import TarjetaColores from "./componentes/TarjetaColores/TarjetaColores";
import PersonajeFavorito from "./componentes/PersonajeFavorito/PersonajeFavorito";
import AgendaPersonas from "./componentes/AgendaPersonas/AgendaPersonas";

function App() {
  
  return (
    <>
      <InformacionPersonal/>
      <Card
        titulo={"Pasatiempos"}
        imagen1={imagenPasatiempo1}
        opcion1={"Jugar con mi hijo"}
        imagen2={imagenPasatiempo2}
        opcion2={"Ver television"}
        imagen3={imagenPasatiempo3}
        opcion3={"Jugar ajedrez"}
      />
      <Card
        titulo={"Comidas"}
        imagen1={imagenComida1}
        opcion1={"Hamburguesa"}
        imagen2={imagenComida2}
        opcion2={"Pizza"}
        imagen3={imagenComida3}
        opcion3={"Pasta"}
      />
      <Card
        titulo={"Carros"}
        imagen1={imagenCarro1}
        opcion1={"Mercedes Benz G-Class"}
        imagen2={imagenCarro2}
        opcion2={"Toyota Prado"}
        imagen3={imagenCarro3}
        opcion3={"Ferrari"}
      />
      <TarjetaColores/>
      <PersonajeFavorito/>
      <AgendaPersonas/>
    </>
  );
}

export default App;
