using Microsoft.EntityFrameworkCore;
using InventoryApi.Data;
using InventoryApi.Models;

namespace InventoryApi.Services;

public class ProductoService
{
    private readonly InventoryContext _context;

    public ProductoService(InventoryContext context)
    {
        _context = context;
    }

    public async Task<List<Producto>> ObtenerInventario()
    {
        return await _context.Productos.ToListAsync();
    }

    public async Task<Producto?> ObtenerPorId(int id)
    {
        return await _context.Productos.FindAsync(id);
    }

    public async Task<bool> RegistrarMovimiento(MovimientoRequest request)
    {
        var producto = await _context.Productos.FindAsync(request.ProductoId);
        if (producto == null) return false;

        if (request.Tipo.ToLower() == "entrada")
        {
            producto.Cantidad += request.Cantidad;
        }
        else if (request.Tipo.ToLower() == "salida")
        {
            if (producto.Cantidad < request.Cantidad) return false;
            producto.Cantidad -= request.Cantidad;
        }
        else
        {
            return false;
        }

        var movimiento = new Movimiento
        {
            ProductoId = request.ProductoId,
            Tipo = request.Tipo.ToLower(),
            Cantidad = request.Cantidad,
            Fecha = DateTime.UtcNow
        };

        _context.Movimientos.Add(movimiento);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<List<MovimientoResponse>> ObtenerHistorial()
    {
        return await _context.Movimientos
            .Include(m => m.Producto)
            .OrderByDescending(m => m.Fecha)
            .Select(m => new MovimientoResponse
            {
                Id = m.Id,
                ProductoId = m.ProductoId,
                NombreProducto = m.Producto!.Nombre,
                Tipo = m.Tipo,
                Cantidad = m.Cantidad,
                Fecha = m.Fecha
            })
            .ToListAsync();
    }
}
