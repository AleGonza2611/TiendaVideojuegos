
import { useEffect, useState } from "react";
import API_URL from "../services/api";

function Pedidos() {
    const [pedidos, setPedidos] = useState([]);
    const [juegos, setJuegos] = useState([]);

    const [nombreCliente, setNombreCliente] = useState("");
    const [juegoId, setJuegoId] = useState("");
    const [cantidad, setCantidad] = useState(1);
    const [estado, setEstado] = useState("Pendiente");

    const [pedidoEditando, setPedidoEditando] = useState(null);
    const [error, setError] = useState("");

    const cargarDatos = async () => {
        try {
            const [respuestaPedidos, respuestaJuegos] = await Promise.all([
                fetch(`${API_URL}/pedidos`),
                fetch(`${API_URL}/juegos`)
            ]);

            if (!respuestaPedidos.ok || !respuestaJuegos.ok) {
                throw new Error("No se pudieron cargar los datos.");
            }

            const datosPedidos = await respuestaPedidos.json();
            const datosJuegos = await respuestaJuegos.json();

            setPedidos(datosPedidos);
            setJuegos(datosJuegos);
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const juegoSeleccionado = juegos.find(
        juego => juego.id === Number(juegoId)
    );

    const precio = juegoSeleccionado ? juegoSeleccionado.precio : 0;
    const total = precio * Number(cantidad);

    const limpiarFormulario = () => {
        setNombreCliente("");
        setJuegoId("");
        setCantidad(1);
        setEstado("Pendiente");
        setPedidoEditando(null);
        setError("");
    };

    const guardarPedido = async (e) => {
        e.preventDefault();
        setError("");

        const pedido = {
            nombreCliente,
            juegoId: Number(juegoId),
            cantidad: Number(cantidad),
            estado
        };

        try {
            const respuesta = await fetch(
                pedidoEditando
                    ? `${API_URL}/pedidos/${pedidoEditando}`
                    : `${API_URL}/pedidos`,
                {
                    method: pedidoEditando ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(pedido)
                }
            );

            if (!respuesta.ok) {
                const mensaje = await respuesta.text();
                throw new Error(mensaje || "No se pudo guardar el pedido.");
            }

            limpiarFormulario();
            await cargarDatos();
        } catch (error) {
            setError(error.message);
        }
    };

    const editarPedido = (pedido) => {
        setPedidoEditando(pedido.id);
        setNombreCliente(pedido.nombreCliente);
        setJuegoId(String(pedido.juegoId));
        setCantidad(pedido.cantidad);
        setEstado(pedido.estado);
        setError("");
    };

    const eliminarPedido = async (id) => {
        if (!window.confirm("¿Deseas eliminar este pedido?")) {
            return;
        }

        try {
            const respuesta = await fetch(`${API_URL}/pedidos/${id}`, {
                method: "DELETE"
            });

            if (!respuesta.ok) {
                throw new Error("No se pudo eliminar el pedido.");
            }

            await cargarDatos();
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div>
            <h1>Gestión de pedidos</h1>

            <h2>{pedidoEditando ? "Editar pedido" : "Registrar pedido"}</h2>

            {error && <p>{error}</p>}

            <form onSubmit={guardarPedido}>
                <div>
                    <label>Nombre del cliente:</label>
                    <input
                        type="text"
                        value={nombreCliente}
                        onChange={(e) => setNombreCliente(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Juego:</label>
                    <select
                        value={juegoId}
                        onChange={(e) => setJuegoId(e.target.value)}
                        required
                    >
                        <option value="">Seleccione un juego</option>

                        {juegos.map((juego) => (
                            <option key={juego.id} value={juego.id}>
                                {juego.nombre} - ₡{juego.precio}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label>Cantidad:</label>
                    <input
                        type="number"
                        min="1"
                        value={cantidad}
                        onChange={(e) => setCantidad(e.target.value)}
                        required
                    />
                </div>

                <p>Precio unitario: ₡{precio.toFixed(2)}</p>
                <p>Total: ₡{total.toFixed(2)}</p>

                <div>
                    <label>Estado:</label>
                    <select
                        value={estado}
                        onChange={(e) => setEstado(e.target.value)}
                    >
                        <option value="Pendiente">Pendiente</option>
                        <option value="Completado">Completado</option>
                        <option value="Cancelado">Cancelado</option>
                    </select>
                </div>

                <button type="submit">
                    {pedidoEditando ? "Guardar cambios" : "Registrar pedido"}
                </button>

                {pedidoEditando && (
                    <button type="button" onClick={limpiarFormulario}>
                        Cancelar edición
                    </button>
                )}
            </form>

            <hr />

            <h2>Lista de pedidos</h2>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Cliente</th>
                        <th>Juego</th>
                        <th>Cantidad</th>
                        <th>Precio</th>
                        <th>Total</th>
                        <th>Fecha</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {pedidos.map((pedido) => (
                        <tr key={pedido.id}>
                            <td>{pedido.id}</td>
                            <td>{pedido.nombreCliente}</td>
                            <td>{pedido.juego}</td>
                            <td>{pedido.cantidad}</td>
                            <td>₡{Number(pedido.precio).toFixed(2)}</td>
                            <td>₡{Number(pedido.total).toFixed(2)}</td>
                            <td>
                                {pedido.fecha
                                    ? new Date(pedido.fecha).toLocaleDateString()
                                    : ""}
                            </td>
                            <td>{pedido.estado}</td>
                            <td>
                                <button onClick={() => editarPedido(pedido)}>
                                    Editar
                                </button>

                                <button onClick={() => eliminarPedido(pedido.id)}>
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}

                    {pedidos.length === 0 && (
                        <tr>
                            <td colSpan="9">No hay pedidos registrados.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Pedidos;
