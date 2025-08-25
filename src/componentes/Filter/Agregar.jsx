import { useState } from "react";

export default function Agregar() {
  const [lista, setLista] = useState([
    { id: 1, nombre: "Carlos" },
    { id: 2, nombre: "María" },
    { id: 3, nombre: "Javier" },
  ]);
  const [nombre, setNombre] = useState("");
  const [filtro, setFiltro] = useState("");

  // Agregar registro
  const agregar = () => {
    if (nombre.trim() === "") return;
    const nuevo = {
      id: Date.now(),
      nombre,
    };
    setLista([...lista, nuevo]);
    setNombre("");
  };

  // Eliminar registro
  const eliminar = (id) => {
    setLista(lista.filter((item) => item.id !== id));
  };

  // Filtrar registros
  const listaFiltrada = lista.filter((item) =>
    item.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Gestión de Lista</h2>

      {/* Input para agregar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Ingrese un nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="border px-2 py-1 mr-2"
        />
        <button
          onClick={agregar}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Agregar
        </button>
      </div>

      {/* Input para filtrar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Filtrar por nombre"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="border px-2 py-1"
        />
      </div>

      {/* Lista */}
      <ul>
        {listaFiltrada.map((item) => (
          <li
            key={item.id}
            className="flex justify-between items-center border-b py-1"
          >
            {item.nombre}
            <button
              onClick={() => eliminar(item.id)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
