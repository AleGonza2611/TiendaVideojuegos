
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Juegos from "./pages/Juegos";
import Pedidos from "./pages/Pedidos";

function App() {
    return (
        <BrowserRouter>
            <div>
                <h1>Tienda de Videojuegos</h1>

                <nav>
                    <Link to="/">Juegos</Link>
                    {" | "}
                    <Link to="/pedidos">Pedidos</Link>
                </nav>

                <hr />

                <Routes>
                    <Route path="/" element={<Juegos />} />
                    <Route path="/pedidos" element={<Pedidos />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
