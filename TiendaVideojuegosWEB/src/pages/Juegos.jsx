
import { useEffect, useState } from "react";
import API_URL from "../services/api";

function Juegos() {
    const [juegos, setJuegos] = useState([]);

    const [nombre, setNombre] = useState("");
    const [plataforma, setPlataforma] = useState("");
    const [genero, setGenero] = useState("");
    const [precio, setPrecio] = useState("");
    const [stock, setStock] = useState("");

    const [juegoEditando, setJuegoEditando] = useState(null);
    const [error, setError] = useState("");

    // READ: Obtener todos los juegos
    const cargarJuegos = async () => {
        try {
            const respuesta = await fetch(`${API_URL}/juegos`);

            if (!respuesta.ok) {
                throw new Error("No se pudieron cargar los juegos.");
            }

            const datos = await respuesta.json();
            setJuegos(datos);
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        cargarJuegos();
    }, []);

    // Limpiar formulario
    const limpiarFormulario = () => {
        setNombre("");
        setPlataforma("");
        setGenero("");
        setPrecio("");
        setStock("");
        setJuegoEditando(null);
        setError("");
    };

    // CREATE / UPDATE: Registrar o editar un juego
    const guardarJuego = async (e) => {
        e.preventDefault();
        setError("");

        const juego = {
            nombre,
            plataforma,
            genero,
            precio: Number(precio),
            stock: Number(stock)
        };

        try {
            const respuesta = await fetch(
                juegoEditando
                    ? `${API_URL}/juegos/${juegoEditando}`
                    : `${API_URL}/juegos`,
                {
                    method: juegoEditando ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(juego)
                }
            );

            if (!respuesta.ok) {
                const mensaje = await respuesta.text();
                throw new Error(mensaje || "No se pudo guardar el juego.");
            }

            limpiarFormulario();
            await cargarJuegos();
        } catch (error) {
            setError(error.message);
        }
    };

    // Cargar información del juego en el formulario
    const editarJuego = (juego) => {
        setJuegoEditando(juego.id);
        setNombre(juego.nombre);
        setPlataforma(juego.plataforma);
        setGenero(juego.genero);
        setPrecio(juego.precio);
        setStock(juego.stock);
        setError("");
    };

    // DELETE: Eliminar un juego
    const eliminarJuego = async (id) => {
        const confirmar = window.confirm(
            "¿Deseas eliminar este juego?"
        );

        if (!confirmar) return;

        try {
            const respuesta = await fetch(`${API_URL}/juegos/${id}`, {
                method: "DELETE"
            });

            if (!respuesta.ok) {
                throw new Error("No se pudo eliminar el juego.");
            }

            await cargarJuegos();
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div>
            <h1>Gestión de juegos</h1>

            <h2>
                {juegoEditando ? "Editar juego" : "Registrar juego"}
            </h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={guardarJuego}>
                <div>
                    <label>Nombre:</label>
                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Plataforma:</label>
                    <input
                        type="text"
                        value={plataforma}
                        onChange={(e) => setPlataforma(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Género:</label>
                    <input
                        type="text"
                        value={genero}
                        onChange={(e) => setGenero(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Precio:</label>
                    <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={precio}
                        onChange={(e) => setPrecio(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Stock:</label>
                    <input
                        type="number"
                        min="0"
                        step="1"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">
                    {juegoEditando ? "Guardar cambios" : "Registrar juego"}
                </button>

                {juegoEditando && (
                    <button type="button" onClick={limpiarFormulario}>
                        Cancelar edición
                    </button>
                )}
            </form>

            <hr />

            <h2>Lista de juegos</h2>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Plataforma</th>
                        <th>Género</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {juegos.map((juego) => (
                        <tr key={juego.id}>
                            <td>{juego.id}</td>
                            <td>{juego.nombre}</td>
                            <td>{juego.plataforma}</td>
                            <td>{juego.genero}</td>
                            <td>₡{Number(juego.precio).toFixed(2)}</td>
                            <td>{juego.stock}</td>
                            <td>
                                <button onClick={() => editarJuego(juego)}>
                                    Editar
                                </button>

                                <button onClick={() => eliminarJuego(juego.id)}>
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}

                    {juegos.length === 0 && (
                        <tr>
                            <td colSpan="7">
                                No hay juegos registrados.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Juegos;
