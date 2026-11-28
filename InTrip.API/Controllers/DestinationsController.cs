using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InTrip.API.Data;
using InTrip.API.Models;

namespace InTrip.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DestinationsController : ControllerBase
{
    private readonly AppDbContext _context;

    public DestinationsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Destination>>> GetDestinations()
    {
        return await _context.Destinations.ToListAsync();
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult<Destination>> CreateDestination([FromBody] Destination destination)
    {
        _context.Destinations.Add(destination);
        await _context.SaveChangesAsync();
        return Ok(destination);
    }
}
