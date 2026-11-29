using System.ComponentModel.DataAnnotations;

namespace InTrip.API.DTOs;

public class BookingCreateDto
{
    [Required]
    public int TripId { get; set; }

    [Required(ErrorMessage = "اسم العميل مطلوب")]
    [MaxLength(100, ErrorMessage = "اسم العميل لا يمكن أن يتجاوز 100 حرف")]
    public string CustomerName { get; set; } = string.Empty;

    [Required(ErrorMessage = "البريد الإلكتروني مطلوب")]
    [EmailAddress(ErrorMessage = "صيغة البريد الإلكتروني غير صحيحة")]
    [MaxLength(120)]
    public string CustomerEmail { get; set; } = string.Empty;

    [Required(ErrorMessage = "رقم الهاتف مطلوب")]
    [MaxLength(25, ErrorMessage = "رقم الهاتف غير صالح")]
    public string CustomerPhone { get; set; } = string.Empty;

    [Range(1, 50, ErrorMessage = "عدد الأفراد يجب أن يكون بين 1 و 50")]
    public int NumberOfPeople { get; set; } = 1;

    public DateTime? TravelDate { get; set; }
    
    [MaxLength(150)]
    public string SelectedHotel { get; set; } = string.Empty;
    
    [MaxLength(50)]
    public string? CouponCode { get; set; }
    
    [Range(0, 50000)]
    public decimal DiscountAmount { get; set; } = 0;
    
    public bool IsCouples { get; set; } = false;
    
    [MaxLength(300)]
    public string? MarriageProofNote { get; set; }
    
    [MaxLength(500)]
    public string? AdditionalDetails { get; set; }
    
    [MaxLength(500)]
    public string? Notes { get; set; }
}

public class BookingStatusUpdateDto
{
    [Required]
    [RegularExpression("^(Pending|Confirmed|Cancelled|Completed)$", ErrorMessage = "حالة الحجز غير صالحة")]
    public string Status { get; set; } = "Confirmed"; // Pending, Confirmed, Cancelled, Completed
}
