import React, { useState } from "react";
import "./AgendaPersonas.css";

export default function AgendaPersonas() {
  const [contactos, setContactos] = useState([
    {
      id: 1,
      nombre: "Carlos Ramírez",
      telefono: "8888-1111",
      correo: "carlos.ramirez@example.com",
    },
    {
      id: 2,
      nombre: "María López",
      telefono: "8888-2222",
      correo: "maria.lopez@example.com",
    },
    {
      id: 3,
      nombre: "José Fernández",
      telefono: "8888-3333",
      correo: "jose.fernandez@example.com",
    },
  ]);

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [filtroNombre, setFiltroNombre] = useState("");

  // Agregar un contacto a la agenda
  const agregar = () => {
    
    if (!nombre.trim() || !correo.trim() || !telefono.trim()) return;

    const nuevo = {
      id: contactos.length + 1,
      nombre: nombre,
      telefono: telefono,
      correo: correo,
    };

    setContactos([...contactos, nuevo]);
    setNombre("");
    setCorreo("");
    setTelefono("");
    alert("Se ha guardado el contacto!");
  };

  // Filtrar un contacto por nombre
  const filtradosPorNombre = contactos.filter((p) =>
    p.nombre.toLowerCase().includes(filtroNombre.toLowerCase())
  );

  // Eliminar un contacto de la agenda
  const eliminar = (id) => {
    setContactos(contactos.filter((item) => item.id !== id));
  };

  // Valida que no se refresque la pagina
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="form-container">
      <h2>Agenda de contactos</h2>
      <div>
        <input
          type="text"
          value={filtroNombre}
          placeholder="Buscar por nombre..."
          onChange={(e) => {
            setFiltroNombre(e.target.value);
          }}
        />
      </div>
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
            {filtradosPorNombre.map((e) => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.nombre}</td>
                <td>{e.telefono}</td>
                <td>{e.correo}</td>
                <td>
                  <button onClick={() => eliminar(e.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="tbNombre">Nombre</label>
          <input
            id="tbNombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          ></input>
        </div>
        <div>
          <label htmlFor="tbTelefono">Telefono</label>
          <input
            id="tbTelefono"
            type="text"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          ></input>
          <div>
            <label htmlFor="tbCorreo">Correo</label>
            <input
              id="tbCorreo"
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            ></input>
          </div>
          <button type="submit" onClick={agregar}>Agregar</button>
        </div>
      </form>
    </div>
  );
}