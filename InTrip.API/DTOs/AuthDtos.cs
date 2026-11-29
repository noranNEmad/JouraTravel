using System.ComponentModel.DataAnnotations;

namespace InTrip.API.DTOs;

public class RegisterDto
{
    [Required(ErrorMessage = "الاسم بالكامل مطلوب")]
    [MaxLength(100, ErrorMessage = "الاسم لا يمكن أن يتجاوز 100 حرف")]
    public string FullName { get; set; } = string.Empty;

    [Required(ErrorMessage = "البريد الإلكتروني مطلوب")]
    [EmailAddress(ErrorMessage = "صيغة البريد الإلكتروني غير صحيحة")]
    [MaxLength(120, ErrorMessage = "البريد الإلكتروني لا يمكن أن يتجاوز 120 حرف")]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "كلمة المرور مطلوبة")]
    [MinLength(6, ErrorMessage = "كلمة المرور يجب أن لا تقل عن 6 أحرف")]
    [MaxLength(100, ErrorMessage = "كلمة المرور لا يمكن أن تتجاوز 100 حرف")]
    public string Password { get; set; } = string.Empty;

    [MaxLength(20, ErrorMessage = "رقم الهاتف غير صالح")]
    public string PhoneNumber { get; set; } = string.Empty;
}

public class LoginDto
{
    [Required(ErrorMessage = "البريد الإلكتروني مطلوب")]
    [EmailAddress(ErrorMessage = "صيغة البريد الإلكتروني غير صحيحة")]
    [MaxLength(120)]
    public string Email { get; set; } = string.Empty;

    [Required(ErrorMessage = "كلمة المرور مطلوبة")]
    [MaxLength(100)]
    public string Password { get; set; } = string.Empty;
}

public class AuthResponseDto
{
    public string Token { get; set; } = string.Empty;
    public string UserId { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = "User";
    public DateTime ExpiresAt { get; set; }
}
