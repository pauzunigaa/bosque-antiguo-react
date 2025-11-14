import { useEffect, useState } from "react";
import { getProductos } from "../services/productos";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProductos()
      .then(setProductos)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ color: "white" }}>Cargando productos...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error.message}</p>;

  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <h1>Productos</h1>
      {productos.map((p) => (
        <div
          key={p.id}
          style={{
            background: "#333",
            margin: "1rem 0",
            padding: "1rem",
            borderRadius: "8px",
          }}
        >
          <img src={p.imagenUrl} alt={p.nombre} width="150" />
          <h3>{p.nombre}</h3>
          <p>{p.descripcion}</p>
          <strong>${p.precio}</strong>
        </div>
      ))}
    </div>
  );
}

