namespace InTrip.API.Models;

public class Booking
{
    public int Id { get; set; }
    
    public int TripId { get; set; }
    public Trip? Trip { get; set; }
    
    public string? UserId { get; set; }
    public ApplicationUser? User { get; set; }
    
    public string CustomerName { get; set; } = string.Empty;
    public string CustomerEmail { get; set; } = string.Empty;
    public string CustomerPhone { get; set; } = string.Empty;
    
    public int NumberOfPeople { get; set; } = 1;
    public decimal TotalPrice { get; set; }
    
    public DateTime BookingDate { get; set; } = DateTime.UtcNow;
    public DateTime? TravelDate { get; set; }
    
    public string SelectedHotel { get; set; } = string.Empty;
    public string? CouponCode { get; set; }
    public decimal DiscountAmount { get; set; } = 0;
    
    public bool IsCouples { get; set; } = false;
    public string? MarriageProofNote { get; set; }
    public string? AdditionalDetails { get; set; }

    // Status: Pending, Confirmed, Cancelled, Completed
    public string Status { get; set; } = "Pending";
    
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
