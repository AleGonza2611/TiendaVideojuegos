using System.ComponentModel.DataAnnotations;

namespace TiendaVideojuegosAPI.Models
{
    public class Juego
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "El nombre es obligatorio.")]
        [StringLength(100)]
        public string Nombre { get; set; } = string.Empty;

        [Required(ErrorMessage = "La plataforma es obligatoria.")]
        public string Plataforma { get; set; } = string.Empty;

        [Required(ErrorMessage = "El género es obligatorio.")]
        public string Genero { get; set; } = string.Empty;

        [Range(0.01, 1000000, ErrorMessage = "El precio debe ser mayor que cero.")]
        public decimal Precio { get; set; }

        [Range(0, 100000, ErrorMessage = "El stock no puede ser menor a cero.")]
        public int Stock { get; set; }
    }
}
