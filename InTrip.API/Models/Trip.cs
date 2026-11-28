namespace InTrip.API.Models;

public class Trip
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    
    public decimal Price { get; set; }
    public decimal? OriginalPrice { get; set; }
    
    public int DurationDays { get; set; }
    public int DurationNights { get; set; }
    
    public string MainImageUrl { get; set; } = string.Empty;
    public string GalleryImages { get; set; } = "[]"; // JSON array of image URLs
    
    public int DestinationId { get; set; }
    public Destination? Destination { get; set; }
    
    public int CategoryId { get; set; }
    public Category? Category { get; set; }
    
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    
    public int MaxSeats { get; set; } = 30;
    public int AvailableSeats { get; set; } = 30;
    public bool IsFeatured { get; set; } = false;
    
    public string Hotels { get; set; } = "[]"; // JSON array of { name: "", stars: 4, price: 2400, description: "" }
    public string Itinerary { get; set; } = "[]"; // JSON array of { day: 1, title: "", details: "" }
    public string Included { get; set; } = "[]"; // JSON array of strings
    public string Excluded { get; set; } = "[]"; // JSON array of strings
    
    public string MeetingPoint { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
