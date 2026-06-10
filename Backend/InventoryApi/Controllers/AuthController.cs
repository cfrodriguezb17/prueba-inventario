using Microsoft.AspNetCore.Mvc;
using InventoryApi.Models;
using InventoryApi.Services;

namespace InventoryApi.Controllers;

[ApiController]
[Route("auth")]
public class AuthController : ControllerBase
{
    private readonly AuthService _authService;

    public AuthController(AuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        var result = _authService.Login(request);
        if (result == null)
            return Unauthorized(new { message = "Credenciales invalidas" });

        return Ok(result);
    }
}
