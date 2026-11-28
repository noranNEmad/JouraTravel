using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InTrip.API.Data;
using InTrip.API.DTOs;
using InTrip.API.Models;

namespace InTrip.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TripsController : ControllerBase
{
    private readonly AppDbContext _context;

    public TripsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Trip>>> GetTrips([FromQuery] TripQueryDto query)
    {
        var tripsQuery = _context.Trips
            .Include(t => t.Destination)
            .Include(t => t.Category)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var search = query.Search.Trim().ToLower();
            tripsQuery = tripsQuery.Where(t =>
                t.Title.ToLower().Contains(search) ||
                t.Description.ToLower().Contains(search) ||
                (t.Destination != null && t.Destination.Name.ToLower().Contains(search)));
        }

        if (query.DestinationId.HasValue)
        {
            tripsQuery = tripsQuery.Where(t => t.DestinationId == query.DestinationId.Value);
        }

        if (query.CategoryId.HasValue)
        {
            tripsQuery = tripsQuery.Where(t => t.CategoryId == query.CategoryId.Value);
        }

        if (query.MinPrice.HasValue)
        {
            tripsQuery = tripsQuery.Where(t => t.Price >= query.MinPrice.Value);
        }

        if (query.MaxPrice.HasValue)
        {
            tripsQuery = tripsQuery.Where(t => t.Price <= query.MaxPrice.Value);
        }

        if (query.FeaturedOnly.HasValue && query.FeaturedOnly.Value)
        {
            tripsQuery = tripsQuery.Where(t => t.IsFeatured);
        }

        tripsQuery = query.SortBy switch
        {
            "price_asc" => tripsQuery.OrderBy(t => t.Price),
            "price_desc" => tripsQuery.OrderByDescending(t => t.Price),
            _ => tripsQuery.OrderByDescending(t => t.CreatedAt)
        };

        return await tripsQuery.ToListAsync();
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Trip>> GetTripById(int id)
    {
        var trip = await _context.Trips
            .Include(t => t.Destination)
            .Include(t => t.Category)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (trip == null)
        {
            return NotFound(new { message = "الرحلة غير موجودة" });
        }

        return trip;
    }

    [HttpGet("slug/{slug}")]
    public async Task<ActionResult<Trip>> GetTripBySlug(string slug)
    {
        var trip = await _context.Trips
            .Include(t => t.Destination)
            .Include(t => t.Category)
            .FirstOrDefaultAsync(t => t.Slug == slug);

        if (trip == null)
        {
            return NotFound(new { message = "الرحلة غير موجودة" });
        }

        return trip;
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult<Trip>> CreateTrip([FromBody] TripCreateUpdateDto dto)
    {
        var trip = new Trip
        {
            Title = dto.Title,
            Slug = GenerateSlug(dto.Title),
            ShortDescription = dto.ShortDescription,
            Description = dto.Description,
            Price = dto.Price,
            OriginalPrice = dto.OriginalPrice,
            DurationDays = dto.DurationDays,
            DurationNights = dto.DurationNights,
            MainImageUrl = dto.MainImageUrl,
            GalleryImages = dto.GalleryImages,
            DestinationId = dto.DestinationId,
            CategoryId = dto.CategoryId,
            StartDate = dto.StartDate,
            EndDate = dto.EndDate,
            MaxSeats = dto.MaxSeats,
            AvailableSeats = dto.AvailableSeats,
            IsFeatured = dto.IsFeatured,
            Hotels = dto.Hotels,
            Itinerary = dto.Itinerary,
            Included = dto.Included,
            Excluded = dto.Excluded,
            MeetingPoint = dto.MeetingPoint,
            CreatedAt = DateTime.UtcNow
        };

        _context.Trips.Add(trip);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTripById), new { id = trip.Id }, trip);
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateTrip(int id, [FromBody] TripCreateUpdateDto dto)
    {
        var trip = await _context.Trips.FindAsync(id);
        if (trip == null)
        {
            return NotFound(new { message = "الرحلة غير موجودة" });
        }

        trip.Title = dto.Title;
        trip.ShortDescription = dto.ShortDescription;
        trip.Description = dto.Description;
        trip.Price = dto.Price;
        trip.OriginalPrice = dto.OriginalPrice;
        trip.DurationDays = dto.DurationDays;
        trip.DurationNights = dto.DurationNights;
        trip.MainImageUrl = dto.MainImageUrl;
        trip.GalleryImages = dto.GalleryImages;
        trip.DestinationId = dto.DestinationId;
        trip.CategoryId = dto.CategoryId;
        trip.StartDate = dto.StartDate;
        trip.EndDate = dto.EndDate;
        trip.MaxSeats = dto.MaxSeats;
        trip.AvailableSeats = dto.AvailableSeats;
        trip.IsFeatured = dto.IsFeatured;
        trip.Hotels = dto.Hotels;
        trip.Itinerary = dto.Itinerary;
        trip.Included = dto.Included;
        trip.Excluded = dto.Excluded;
        trip.MeetingPoint = dto.MeetingPoint;

        await _context.SaveChangesAsync();
        return Ok(trip);
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteTrip(int id)
    {
        var trip = await _context.Trips.FindAsync(id);
        if (trip == null)
        {
            return NotFound(new { message = "الرحلة غير موجودة" });
        }

        _context.Trips.Remove(trip);
        await _context.SaveChangesAsync();

        return Ok(new { message = "تم حذف الرحلة بنجاح" });
    }

    private static string GenerateSlug(string title)
    {
        var clean = title.ToLower().Trim().Replace(" ", "-");
        return $"{clean}-{DateTime.UtcNow.Ticks % 10000}";
    }
}
