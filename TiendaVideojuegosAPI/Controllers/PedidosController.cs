
using Microsoft.AspNetCore.Mvc;
using TiendaVideojuegosAPI.Models;

namespace TiendaVideojuegosAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PedidosController : ControllerBase
    {
        private static List<Pedido> pedidos = new List<Pedido>();

        private static int siguienteId = 1;

        // GET: api/pedidos
        [HttpGet]
        public IActionResult ObtenerPedidos()
        {
            return Ok(pedidos);
        }

        // GET: api/pedidos/1
        [HttpGet("{id}")]
        public IActionResult ObtenerPedido(int id)
        {
            var pedido = pedidos.FirstOrDefault(p => p.Id == id);

            if (pedido == null)
            {
                return NotFound("No se encontró el pedido.");
            }

            return Ok(pedido);
        }

        // POST: api/pedidos
        [HttpPost]
        public IActionResult CrearPedido(Pedido pedido)
        {
            var juego = JuegosController.ObtenerJuegoPorId(pedido.JuegoId);

            if (juego == null)
            {
                return BadRequest("El videojuego seleccionado no existe.");
            }

            if (pedido.Cantidad > juego.Stock)
            {
                return BadRequest("No hay suficiente stock disponible.");
            }

            pedido.Id = siguienteId++;
            pedido.Juego = juego.Nombre;
            pedido.Precio = juego.Precio;
            pedido.Total = pedido.Precio * pedido.Cantidad;
            pedido.Fecha = pedido.Fecha == default
                ? DateTime.Now
                : pedido.Fecha;

            pedidos.Add(pedido);

            juego.Stock -= pedido.Cantidad;

            return CreatedAtAction(
                nameof(ObtenerPedido),
                new { id = pedido.Id },
                pedido
            );
        }

        // PUT: api/pedidos/1
        [HttpPut("{id}")]
        public IActionResult ActualizarPedido(int id, Pedido pedidoActualizado)
        {
            var pedido = pedidos.FirstOrDefault(p => p.Id == id);

            if (pedido == null)
            {
                return NotFound("No se encontró el pedido.");
            }

            var juego = JuegosController.ObtenerJuegoPorId(
                pedidoActualizado.JuegoId
            );

            if (juego == null)
            {
                return BadRequest("El videojuego seleccionado no existe.");
            }

            int stockDisponible = juego.Stock;

            if (pedido.JuegoId == juego.Id)
            {
                stockDisponible += pedido.Cantidad;
            }

            if (pedidoActualizado.Cantidad > stockDisponible)
            {
                return BadRequest("No hay suficiente stock disponible.");
            }

            // Devolver el stock del pedido anterior
            var juegoAnterior = JuegosController.ObtenerJuegoPorId(
                pedido.JuegoId
            );

            if (juegoAnterior != null)
            {
                juegoAnterior.Stock += pedido.Cantidad;
            }

            // Actualizar el pedido
            pedido.NombreCliente = pedidoActualizado.NombreCliente;
            pedido.JuegoId = juego.Id;
            pedido.Juego = juego.Nombre;
            pedido.Cantidad = pedidoActualizado.Cantidad;
            pedido.Precio = juego.Precio;
            pedido.Total = pedido.Precio * pedido.Cantidad;
            pedido.Fecha = pedidoActualizado.Fecha;
            pedido.Estado = pedidoActualizado.Estado;

            // Descontar el nuevo stock
            juego.Stock -= pedido.Cantidad;

            return Ok(pedido);
        }

        // DELETE: api/pedidos/1
        [HttpDelete("{id}")]
        public IActionResult EliminarPedido(int id)
        {
            var pedido = pedidos.FirstOrDefault(p => p.Id == id);

            if (pedido == null)
            {
                return NotFound("No se encontró el pedido.");
            }

            // Devolver el stock si el pedido no está cancelado
            if (pedido.Estado != "Cancelado")
            {
                var juego = JuegosController.ObtenerJuegoPorId(
                    pedido.JuegoId
                );

                if (juego != null)
                {
                    juego.Stock += pedido.Cantidad;
                }
            }

            pedidos.Remove(pedido);

            return Ok("Pedido eliminado correctamente.");
        }
    }
}
