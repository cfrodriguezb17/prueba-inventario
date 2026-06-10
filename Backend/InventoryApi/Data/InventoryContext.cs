using Microsoft.EntityFrameworkCore;
using InventoryApi.Models;

namespace InventoryApi.Data;

public class InventoryContext : DbContext
{
    public InventoryContext(DbContextOptions<InventoryContext> options) : base(options) { }

    public DbSet<Producto> Productos { get; set; }
    public DbSet<Movimiento> Movimientos { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Movimiento>()
            .HasOne(m => m.Producto)
            .WithMany()
            .HasForeignKey(m => m.ProductoId);

        modelBuilder.Entity<Producto>().HasData(
            new Producto { Id = 1, Nombre = "Laptop HP", Cantidad = 100 },
            new Producto { Id = 2, Nombre = "Mouse Logitech", Cantidad = 250 },
            new Producto { Id = 3, Nombre = "Teclado Mecanico", Cantidad = 150 },
            new Producto { Id = 4, Nombre = "Monitor Samsung", Cantidad = 75 },
            new Producto { Id = 5, Nombre = "Audifonos Sony", Cantidad = 200 }
        );
    }
}
