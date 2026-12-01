
using System.ComponentModel.DataAnnotations;

namespace TiendaVideojuegosAPI.Models
{
    public class Pedido
    {
        public int Id { get; set; }

        [Required]
        public string NombreCliente { get; set; } = string.Empty;

        public int JuegoId { get; set; }

        public string Juego { get; set; } = string.Empty;

        [Range(1, 100000)]
        public int Cantidad { get; set; }

        public decimal Precio { get; set; }

        public decimal Total { get; set; }

        public DateTime Fecha { get; set; }

        [Required]
        public string Estado { get; set; } = "Pendiente";
    }
}
