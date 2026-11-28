using System.ComponentModel.DataAnnotations;

namespace InTrip.API.DTOs;

public class TripCreateUpdateDto
{
    [Required]
    public string Title { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;

    [Required]
    public decimal Price { get; set; }
    public decimal? OriginalPrice { get; set; }

    public int DurationDays { get; set; } = 3;
    public int DurationNights { get; set; } = 2;

    public string MainImageUrl { get; set; } = string.Empty;
    public string GalleryImages { get; set; } = "[]";

    public int DestinationId { get; set; }
    public int CategoryId { get; set; }

    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }

    public int MaxSeats { get; set; } = 30;
    public int AvailableSeats { get; set; } = 30;
    public bool IsFeatured { get; set; } = false;

    public string Hotels { get; set; } = "[]";
    public string Itinerary { get; set; } = "[]";
    public string Included { get; set; } = "[]";
    public string Excluded { get; set; } = "[]";

    public string MeetingPoint { get; set; } = string.Empty;
}

public class TripQueryDto
{
    public string? Search { get; set; }
    public int? DestinationId { get; set; }
    public int? CategoryId { get; set; }
    public decimal? MinPrice { get; set; }
    public decimal? MaxPrice { get; set; }
    public bool? FeaturedOnly { get; set; }
    public string? SortBy { get; set; } // price_asc, price_desc, newest
}
