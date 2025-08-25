import React, { useState } from "react";

export default function Prueba() {
  //   const [contactos, setContactos] = useState([
  //     {
  //       id: 1,
  //       nombre: "Carlos Ramírez",
  //       telefono: "8888-1111",
  //       correo: "carlos.ramirez@example.com",
  //     },
  //     {
  //       id: 2,
  //       nombre: "María López",
  //       telefono: "8888-2222",
  //       correo: "maria.lopez@example.com",
  //     },
  //     {
  //       id: 3,
  //       nombre: "José Fernández",
  //       telefono: "8888-3333",
  //       correo: "jose.fernandez@example.com",
  //     },
  //   ]);

  const [contactos, setContactos] = useState([{
    id: "",
    nombre: "",
    telefono: "",
    correo: ""
  }]);

  const llenarDatos = () => {
    setContactos({
      id: 1,
      nombre: "Carlos Ramírez",
      telefono: "8888-1111",
      correo: "carlos.ramirez@example.com",
    });
  };

  llenarDatos()
  console.log(contactos);

  return (
    <div>
      <div>Prueba</div>
      <button>Llenar datos</button>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <td>Id</td>
              <td>Nombre</td>
              <td>Teléfono</td>
              <td>Correo</td>
              <td>Acción</td>
            </tr>
          </thead>
          <tbody>
            {/* {contactos.map((e) => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.nombre}</td>
                <td>{e.telefono}</td>
                <td>{e.correo}</td>
                <td>
                  <button>Eliminar</button>
                </td>
              </tr>
            ))} */}
          </tbody>
        </table>
      </div>
    </div>
  );
}
