using System.ComponentModel.DataAnnotations;

namespace InTrip.API.DTOs;

public class TripCreateUpdateDto
{
    [Required(ErrorMessage = "عنوان الرحلة مطلوب")]
    [MaxLength(200, ErrorMessage = "عنوان الرحلة لا يمكن أن يتجاوز 200 حرف")]
    public string Title { get; set; } = string.Empty;

    [MaxLength(500)]
    public string ShortDescription { get; set; } = string.Empty;

    [MaxLength(5000)]
    public string Description { get; set; } = string.Empty;

    [Required]
    [Range(0, 1000000, ErrorMessage = "السعر يجب أن يكون قيمة موجبة")]
    public decimal Price { get; set; }
    
    [Range(0, 1000000)]
    public decimal? OriginalPrice { get; set; }

    [Range(1, 365)]
    public int DurationDays { get; set; } = 3;
    
    [Range(0, 365)]
    public int DurationNights { get; set; } = 2;

    [MaxLength(1000)]
    public string MainImageUrl { get; set; } = string.Empty;
    public string GalleryImages { get; set; } = "[]";

    public int DestinationId { get; set; }
    public int CategoryId { get; set; }

    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }

    [Range(1, 1000)]
    public int MaxSeats { get; set; } = 30;
    
    [Range(0, 1000)]
    public int AvailableSeats { get; set; } = 30;
    public bool IsFeatured { get; set; } = false;

    public string Hotels { get; set; } = "[]";
    public string Itinerary { get; set; } = "[]";
    public string Included { get; set; } = "[]";
    public string Excluded { get; set; } = "[]";

    [MaxLength(300)]
    public string MeetingPoint { get; set; } = string.Empty;
}

public class TripQueryDto
{
    [MaxLength(100)]
    public string? Search { get; set; }
    public int? DestinationId { get; set; }
    public int? CategoryId { get; set; }
    
    [Range(0, 1000000)]
    public decimal? MinPrice { get; set; }
    
    [Range(0, 1000000)]
    public decimal? MaxPrice { get; set; }
    public bool? FeaturedOnly { get; set; }
    
    [MaxLength(30)]
    public string? SortBy { get; set; } // price_asc, price_desc, newest
}
