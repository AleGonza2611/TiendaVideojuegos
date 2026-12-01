using Microsoft.AspNetCore.Mvc;
using TiendaVideojuegosAPI.Models;

namespace TiendaVideojuegosAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class JuegosController : ControllerBase
    {
        //Hagan esto para guardar los items en arreglos, mas facil que montar base de datos
        private static List<Juego> juegos = new List<Juego>()
        {
            #region listadoJuegos
            new Juego
             { Id = 1, Nombre = "The Witcher 3: Wild Hunt", Plataforma = "PC", Genero = "RPG", Precio = 15000, Stock = 10 },
             new Juego
             { Id = 2, Nombre = "God of War Ragnarök", Plataforma = "PlayStation 5", Genero = "Acción",Precio = 28000, Stock = 8 },
             new Juego
             { Id = 3, Nombre = "Super Mario Odyssey", Plataforma = "Nintendo Switch", Genero = "Aventura", Precio = 22000, Stock = 12 },
             new Juego
             { Id = 4, Nombre = "Minecraft", Plataforma = "PC", Genero = "Supervivencia", Precio = 12000, Stock = 15 },
             new Juego
             { Id = 5, Nombre = "Red Dead Redemption 2", Plataforma = "Xbox Series X", Genero = "Acción", Precio = 25000, Stock = 6},
             new Juego
             { Id = 6, Nombre = "Elden Ring", Plataforma = "PlayStation 5", Genero = "RPG", Precio = 30000, Stock = 9},
#endregion  
        };

        private static int siguienteId = 7;

        // GET: api/juegos
        [HttpGet]
        public IActionResult ObtenerJuegos()
        {
            return Ok(juegos);
        }

        // GET: api/juegos/1
        [HttpGet("{id}")]
        public IActionResult ObtenerJuego(int id)
        {
            var juego = juegos.FirstOrDefault(j => j.Id == id);

            if (juego == null)
            {
                return NotFound("No se encontró el juego.");
            }

            return Ok(juego);
        }

        // POST: api/juegos
        [HttpPost]
        public IActionResult CrearJuego(Juego juego)
        {
            juego.Id = siguienteId++;

            juegos.Add(juego);

            return CreatedAtAction(
                nameof(ObtenerJuego),
                new { id = juego.Id },
                juego
            );
        }

        // PUT: api/juegos/1
        [HttpPut("{id}")]
        public IActionResult ActualizarJuego(int id, Juego juegoActualizado)
        {
            var juego = juegos.FirstOrDefault(j => j.Id == id);

            if (juego == null)
            {
                return NotFound("No se encontró el juego.");
            }

            juego.Nombre = juegoActualizado.Nombre;
            juego.Plataforma = juegoActualizado.Plataforma;
            juego.Genero = juegoActualizado.Genero;
            juego.Precio = juegoActualizado.Precio;
            juego.Stock = juegoActualizado.Stock;

            return Ok(juego);
        }

        // DELETE: api/juegos/1
        [HttpDelete("{id}")]
        public IActionResult EliminarJuego(int id)
        {
            var juego = juegos.FirstOrDefault(j => j.Id == id);

            if (juego == null)
            {
                return NotFound("No se encontró el juego.");
            }

            juegos.Remove(juego);

            return Ok("Juego eliminado correctamente.");
        }

        //Esto para buscar juegos
        public static Juego? ObtenerJuegoPorId(int id)
        {
            return juegos.FirstOrDefault(j => j.Id == id);
        }
    }
}
