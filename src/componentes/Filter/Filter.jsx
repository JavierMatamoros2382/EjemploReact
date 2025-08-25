import { useState } from "react";

function Filter() {
  const [busqueda, setBusqueda] = useState("");

  const personas = [
    { id: 1, nombre: "Carlos Ramírez", correo: "carlos.ramirez@example.com", telefono: "8888-1111" },
    { id: 2, nombre: "María López", correo: "maria.lopez@example.com", telefono: "8888-2222" },
    { id: 3, nombre: "José Fernández", correo: "jose.fernandez@example.com", telefono: "8888-3333" },
    { id: 4, nombre: "Ana González", correo: "ana.gonzalez@example.com", telefono: "8888-4444" },
    { id: 5, nombre: "Luis Castro", correo: "luis.castro@example.com", telefono: "8888-5555" }
  ];

  // Filtrar según el texto ingresado (en nombre o correo)
  const personasFiltradas = personas.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.correo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Filtro en tiempo real</h1>

      <input
        type="text"
        placeholder="Buscar por nombre o correo"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={{ padding: "8px", width: "250px", marginBottom: "20px" }}
      />

      <ul>
        {personasFiltradas.length > 0 ? (
          personasFiltradas.map((p) => (
            <li key={p.id}>
              <strong>{p.nombre}</strong> - {p.correo} - {p.telefono}
            </li>
          ))
        ) : (
          <li>No se encontraron resultados</li>
        )}
      </ul>
    </div>
  );
}

export default Filter;