using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InTrip.API.Data;
using InTrip.API.DTOs;

namespace InTrip.API.Controllers;

[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class StatsController : ControllerBase
{
    private readonly AppDbContext _context;

    public StatsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<StatsDto>> GetStats()
    {
        var totalTrips = await _context.Trips.CountAsync();
        var bookings = await _context.Bookings.ToListAsync();
        var totalUsers = await _context.Users.CountAsync();

        return new StatsDto
        {
            TotalTrips = totalTrips,
            TotalBookings = bookings.Count,
            PendingBookings = bookings.Count(b => b.Status == "Pending"),
            ConfirmedBookings = bookings.Count(b => b.Status == "Confirmed"),
            TotalRevenue = bookings.Where(b => b.Status == "Confirmed").Sum(b => b.TotalPrice),
            TotalUsers = totalUsers
        };
    }
}
