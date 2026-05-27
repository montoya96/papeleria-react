import { useState } from "react";
import "./App.css";

function App() {
  const [usuario, setUsuario] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [mensajeCarrito, setMensajeCarrito] = useState("");

  const productos = [
    {
      nombre: "Cuaderno Profesional",
      precio: "$45",
      imagen:
        "https://cdn-icons-png.flaticon.com/512/2232/2232688.png",
    },
    {
      nombre: "Lápiz HB",
      precio: "$10",
      imagen:
        "https://cdn-icons-png.flaticon.com/512/2972/2972531.png",
    },
    {
      nombre: "Pluma Azul",
      precio: "$25",
      imagen:
        "https://cdn-icons-png.flaticon.com/512/599/599305.png",
    },
    {
      nombre: "Borrador Escolar",
      precio: "$15",
      imagen:
        "https://cdn-icons-png.flaticon.com/512/1828/1828919.png",
    },
  ];

  // Agregar al carrito
  const agregarCarrito = (producto) => {
    setCarrito([...carrito, producto]);

    setMensajeCarrito(
      `✅ ${producto} agregado al carrito`
    );

    setTimeout(() => {
      setMensajeCarrito("");
    }, 2000);
  };

  // Eliminar del carrito
  const eliminarDelCarrito = (index) => {
    const nuevoCarrito = carrito.filter(
      (_, i) => i !== index
    );
    setCarrito(nuevoCarrito);
  };

  // Buscar productos
  const productosFiltrados = productos.filter(
    (producto) =>
      producto.nombre
        .toLowerCase()
        .includes(busqueda.toLowerCase())
  );

  return (
    <div className="container">
      {/* HEADER */}
      <header className="header">
        <h1>📚 Sistema de Gestión de Papelería</h1>

        <p>
          Proyecto Final - React JS | Gestión de
          Productos y Carrito
        </p>

        <div className="stats">
          <span>
            👤 Usuario:{" "}
            {usuario || "Invitado"}
          </span>

          <span>
            🛒 Productos: {carrito.length}
          </span>
        </div>
      </header>

      {/* LOGIN */}
      <div className="login-box">
        <h2>👤 Login</h2>

        <input
          type="text"
          placeholder="Ingresa tu usuario"
          value={usuario}
          onChange={(e) =>
            setUsuario(e.target.value)
          }
        />

        {usuario && (
          <p>
            Bienvenido, <b>{usuario}</b> 👋
          </p>
        )}
      </div>

      {/* BUSCADOR */}
      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Buscar producto..."
          value={busqueda}
          onChange={(e) =>
            setBusqueda(e.target.value)
          }
        />
      </div>

      {/* MENSAJE */}
      {mensajeCarrito && (
        <div className="mensaje">
          {mensajeCarrito}
        </div>
      )}

      {/* PRODUCTOS */}
      <div className="productos-grid">
        {productosFiltrados.map(
          (producto, index) => (
            <div
              className="card"
              key={index}
            >
              <img
                src={producto.imagen}
                alt={producto.nombre}
              />

              <h3>{producto.nombre}</h3>

              <p className="precio">
                {producto.precio}
              </p>

              <button
                onClick={() =>
                  agregarCarrito(
                    producto.nombre
                  )
                }
              >
                🛒 Agregar al carrito
              </button>
            </div>
          )
        )}
      </div>

      {/* CARRITO */}
      <div className="carrito">
        <h2>
          🛒 Carrito ({carrito.length})
        </h2>

        {carrito.length === 0 ? (
          <p>Tu carrito está vacío</p>
        ) : (
          <ul>
            {carrito.map(
              (item, index) => (
                <li key={index}>
                  {item}

                  <button
                    className="btn-eliminar"
                    onClick={() =>
                      eliminarDelCarrito(
                        index
                      )
                    }
                  >
                    Eliminar
                  </button>
                </li>
              )
            )}
          </ul>
        )}
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          Proyecto Final - Lenguajes de
          Programación Backend
        </p>

        <p>
          Desarrollado por Jorge Montoya |
          React JS
        </p>
      </footer>
    </div>
  );
}

export default App;