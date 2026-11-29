using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InTrip.API.Data;
using InTrip.API.DTOs;
using InTrip.API.Models;
using InTrip.API.Services;

namespace InTrip.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookingsController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly INotificationService _notificationService;

    public BookingsController(AppDbContext context, INotificationService notificationService)
    {
        _context = context;
        _notificationService = notificationService;
    }

    // Public / User Booking creation
    [HttpPost]
    public async Task<ActionResult<Booking>> CreateBooking([FromBody] BookingCreateDto dto)
    {
        var trip = await _context.Trips.FindAsync(dto.TripId);
        if (trip == null)
        {
            return NotFound(new { message = "الرحلة المطلوبة غير موجودة" });
        }

        if (trip.AvailableSeats < dto.NumberOfPeople)
        {
            return BadRequest(new { message = $"عفواً، المقاعد المتاحة لهذه الرحلة هي {trip.AvailableSeats} فقط." });
        }

        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        // Security: Server-side pricing & coupon calculation (defense against price tampering)
        var baseTotal = trip.Price * Math.Max(1, dto.NumberOfPeople);
        decimal verifiedDiscount = 0;

        if (!string.IsNullOrWhiteSpace(dto.CouponCode))
        {
            var code = dto.CouponCode.Trim().ToUpperInvariant();
            if (code == "JOURA2026")
            {
                verifiedDiscount = 250m;
            }
            else if (code == "JOURA10")
            {
                verifiedDiscount = Math.Round(baseTotal * 0.10m, 2);
            }
            else if (code == "WELCOME")
            {
                verifiedDiscount = 150m;
            }
            else
            {
                verifiedDiscount = 0;
            }
        }

        var finalTotal = Math.Max(0, baseTotal - verifiedDiscount);

        var booking = new Booking
        {
            TripId = dto.TripId,
            UserId = userId,
            CustomerName = dto.CustomerName?.Trim() ?? string.Empty,
            CustomerEmail = dto.CustomerEmail?.Trim() ?? string.Empty,
            CustomerPhone = dto.CustomerPhone?.Trim() ?? string.Empty,
            NumberOfPeople = Math.Max(1, dto.NumberOfPeople),
            TotalPrice = finalTotal,
            BookingDate = DateTime.UtcNow,
            TravelDate = dto.TravelDate ?? trip.StartDate,
            SelectedHotel = dto.SelectedHotel,
            CouponCode = !string.IsNullOrWhiteSpace(dto.CouponCode) ? dto.CouponCode.Trim().ToUpperInvariant() : null,
            DiscountAmount = verifiedDiscount,
            IsCouples = dto.IsCouples,
            MarriageProofNote = dto.MarriageProofNote,
            AdditionalDetails = dto.AdditionalDetails,
            Status = "Pending",
            Notes = dto.Notes,
            CreatedAt = DateTime.UtcNow
        };

        // Decrement available seats
        trip.AvailableSeats = Math.Max(0, trip.AvailableSeats - dto.NumberOfPeople);

        _context.Bookings.Add(booking);
        await _context.SaveChangesAsync();

        // Trigger background notifications (Telegram & Email) asynchronously
        _ = _notificationService.SendBookingNotificationAsync(booking, trip);

        return CreatedAtAction(nameof(GetBookingById), new { id = booking.Id }, booking);
    }

    // Security: Authenticated only + IDOR prevention
    [Authorize]
    [HttpGet("{id:int}")]
    public async Task<ActionResult<Booking>> GetBookingById(int id)
    {
        var booking = await _context.Bookings
            .Include(b => b.Trip)
            .FirstOrDefaultAsync(b => b.Id == id);

        if (booking == null)
        {
            return NotFound(new { message = "الحجز غير موجود" });
        }

        // Security: Ensure caller is Admin or the actual owner of the booking
        var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var isAdmin = User.IsInRole("Admin");

        if (!isAdmin && (string.IsNullOrEmpty(currentUserId) || booking.UserId != currentUserId))
        {
            return Forbid();
        }

        return booking;
    }

    // User: Get their own bookings
    [Authorize]
    [HttpGet("my-bookings")]
    public async Task<ActionResult<IEnumerable<Booking>>> GetMyBookings()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId))
        {
            return Unauthorized();
        }

        var bookings = await _context.Bookings
            .Include(b => b.Trip)
            .Where(b => b.UserId == userId)
            .OrderByDescending(b => b.CreatedAt)
            .ToListAsync();

        return bookings;
    }

    // Admin: Get all bookings
    [Authorize(Roles = "Admin")]
    [HttpGet("all")]
    public async Task<ActionResult<IEnumerable<Booking>>> GetAllBookings()
    {
        var bookings = await _context.Bookings
            .Include(b => b.Trip)
            .OrderByDescending(b => b.CreatedAt)
            .ToListAsync();

        return bookings;
    }

    // Admin: Update booking status
    [Authorize(Roles = "Admin")]
    [HttpPatch("{id:int}/status")]
    public async Task<IActionResult> UpdateBookingStatus(int id, [FromBody] BookingStatusUpdateDto dto)
    {
        var booking = await _context.Bookings.Include(b => b.Trip).FirstOrDefaultAsync(b => b.Id == id);
        if (booking == null)
        {
            return NotFound(new { message = "الحجز غير موجود" });
        }

        var previousStatus = booking.Status;
        booking.Status = dto.Status;

        // If cancelled, restore seats
        if (dto.Status == "Cancelled" && previousStatus != "Cancelled" && booking.Trip != null)
        {
            booking.Trip.AvailableSeats += booking.NumberOfPeople;
        }

        await _context.SaveChangesAsync();
        return Ok(booking);
    }
}
