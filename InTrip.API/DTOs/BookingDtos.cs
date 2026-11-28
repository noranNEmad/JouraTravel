using System.ComponentModel.DataAnnotations;

namespace InTrip.API.DTOs;

public class BookingCreateDto
{
    [Required]
    public int TripId { get; set; }

    [Required]
    public string CustomerName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string CustomerEmail { get; set; } = string.Empty;

    [Required]
    public string CustomerPhone { get; set; } = string.Empty;

    [Range(1, 50)]
    public int NumberOfPeople { get; set; } = 1;

    public DateTime? TravelDate { get; set; }
    public string SelectedHotel { get; set; } = string.Empty;
    
    public string? CouponCode { get; set; }
    public decimal DiscountAmount { get; set; } = 0;
    
    public bool IsCouples { get; set; } = false;
    public string? MarriageProofNote { get; set; }
    public string? AdditionalDetails { get; set; }
    public string? Notes { get; set; }
}

public class BookingStatusUpdateDto
{
    [Required]
    public string Status { get; set; } = "Confirmed"; // Pending, Confirmed, Cancelled, Completed
}
