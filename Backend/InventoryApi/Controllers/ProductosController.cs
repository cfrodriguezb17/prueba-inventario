using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using InventoryApi.Models;
using InventoryApi.Services;

namespace InventoryApi.Controllers;

[ApiController]
[Route("productos")]
[Authorize]
public class ProductosController : ControllerBase
{
    private readonly ProductoService _productoService;

    public ProductosController(ProductoService productoService)
    {
        _productoService = productoService;
    }

    [HttpGet("inventario")]
    public async Task<IActionResult> ObtenerInventario()
    {
        var productos = await _productoService.ObtenerInventario();
        return Ok(productos);
    }

    [HttpPost("movimiento")]
    public async Task<IActionResult> RegistrarMovimiento([FromBody] MovimientoRequest request)
    {
        var resultado = await _productoService.RegistrarMovimiento(request);
        if (!resultado)
            return BadRequest(new { message = "Producto no encontrado o stock insuficiente" });

        return Ok(new { message = "Movimiento registrado exitosamente" });
    }

    [HttpGet("historial")]
    public async Task<IActionResult> ObtenerHistorial()
    {
        var historial = await _productoService.ObtenerHistorial();
        return Ok(historial);
    }
}
