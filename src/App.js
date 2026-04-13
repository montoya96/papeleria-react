import { useState } from "react";

function App() {
  const [usuario, setUsuario] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [mensajeCarrito, setMensajeCarrito] = useState("");

  const productos = ["Cuaderno", "Lápiz", "Pluma", "Borrador"];

  const agregarCarrito = (producto) => {
    setCarrito([...carrito, producto]);
    setMensajeCarrito(`¡${producto} agregado al carrito!`);
    setTimeout(() => setMensajeCarrito(""), 2000);
  };

  const productosFiltrados = productos.filter((p) =>
    p.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{ 
      padding: "20px", 
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f0f8ff", // fondo general azul claro
      minHeight: "100vh"
    }}><h1 style={{ textAlign: "center", color: "#333" }}>
  Papelería App - Sprint 3 🚀
</h1>
      

      {/* Login */}
      <div style={{ 
        marginBottom: "20px", 
        backgroundColor: "#fff3cd", // fondo amarillo claro
        padding: "15px", 
        borderRadius: "8px",
        border: "1px solid #ffeeba"
      }}>
        <h2>Login</h2>
        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          style={{ padding: "5px", marginRight: "10px" }}
        />
        {usuario && <p>Bienvenido, <b>{usuario}</b>!</p>}
      </div>

      {/* Buscador */}
      <div style={{ 
        marginBottom: "20px",
        backgroundColor: "#d1ecf1", // fondo azul claro
        padding: "15px",
        borderRadius: "8px",
        border: "1px solid #bee5eb"
      }}>
        <h2>Buscar productos</h2>
        <input
          type="text"
          placeholder="Buscar"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{ padding: "5px" }}
        />
        <ul>
          {productosFiltrados.map((p, index) => (
            <li key={index} style={{ 
              marginTop: "5px",
              padding: "5px",
              backgroundColor: "#fff",
              borderRadius: "4px",
              border: "1px solid #ccc"
            }}>
              {p}{" "}
              <button
                onClick={() => agregarCarrito(p)}
                style={{ 
                  marginLeft: "10px", 
                  padding: "3px 8px", 
                  backgroundColor: "#28a745", 
                  color: "white", 
                  border: "none", 
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                Agregar
              </button>
            </li>
          ))}
          {productosFiltrados.length === 0 && <li>No se encontraron productos.</li>}
        </ul>
      </div>

      {/* Mensaje de carrito */}
      {mensajeCarrito && (
        <p style={{ 
          color: "green", 
          fontWeight: "bold", 
          backgroundColor: "#d4edda", 
          padding: "5px", 
          borderRadius: "4px",
          border: "1px solid #c3e6cb"
        }}>
          {mensajeCarrito}
        </p>
      )}

      {/* Carrito */}
      <div style={{ 
        marginTop: "20px",
        backgroundColor: "#f8d7da", // fondo rojo claro
        padding: "15px",
        borderRadius: "8px",
        border: "1px solid #f5c6cb"
      }}>
        <h2>Carrito</h2>
        {carrito.length === 0 ? (
          <p>Tu carrito está vacío</p>
        ) : (
          <ul>
            {carrito.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;