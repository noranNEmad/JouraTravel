using System.Net;
using System.Net.Mail;
using System.Text;
using System.Text.Json;
using InTrip.API.Models;

namespace InTrip.API.Services;

public class NotificationService : INotificationService
{
    private readonly IConfiguration _configuration;
    private readonly ILogger<NotificationService> _logger;
    private readonly HttpClient _httpClient;

    public NotificationService(
        IConfiguration configuration,
        ILogger<NotificationService> logger,
        IHttpClientFactory httpClientFactory)
    {
        _configuration = configuration;
        _logger = logger;
        _httpClient = httpClientFactory.CreateClient("TelegramNotifier");
    }

    public async Task SendBookingNotificationAsync(Booking booking, Trip? trip)
    {
        var tripTitle = trip?.Title ?? "طلب حجز رحلة / خدمة";
        
        // 1. Send Telegram Notification
        try
        {
            await SendTelegramAlertAsync(booking, tripTitle);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send Telegram booking alert for booking #{BookingId}", booking.Id);
        }

        // 2. Send Email Notification
        try
        {
            await SendEmailAlertAsync(booking, tripTitle);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send Email booking alert for booking #{BookingId}", booking.Id);
        }
    }

    private async Task SendTelegramAlertAsync(Booking booking, string tripTitle)
    {
        var botToken = Environment.GetEnvironmentVariable("TELEGRAM_BOT_TOKEN") 
            ?? _configuration["Telegram:BotToken"];
        var chatId = Environment.GetEnvironmentVariable("TELEGRAM_CHAT_ID") 
            ?? _configuration["Telegram:ChatId"];

        if (string.IsNullOrWhiteSpace(botToken) || string.IsNullOrWhiteSpace(chatId))
        {
            _logger.LogInformation("Telegram Bot notification skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not configured.");
            return;
        }

        var cleanPhone = new string(booking.CustomerPhone.Where(char.IsDigit).ToArray());
        var waLink = cleanPhone.StartsWith("0") 
            ? $"https://wa.me/2{cleanPhone}" 
            : $"https://wa.me/{cleanPhone}";

        var travelDateStr = booking.TravelDate.HasValue 
            ? booking.TravelDate.Value.ToString("yyyy-MM-dd") 
            : "حسب المتاح";

        var sb = new StringBuilder();
        sb.AppendLine("🌟 <b>طلب حجز جديد - Joura Travel</b> ✈️");
        sb.AppendLine("━━━━━━━━━━━━━━━━━━");
        sb.AppendLine("📌 <b>بيانات الطلب:</b>");
        sb.AppendLine($"• <b>الخدمة / الرحلة:</b> {WebUtility.HtmlEncode(tripTitle)}");
        sb.AppendLine($"• <b>تاريخ السفر:</b> {travelDateStr}");
        sb.AppendLine($"• <b>عدد الأفراد:</b> {booking.NumberOfPeople} فرد");
        if (!string.IsNullOrWhiteSpace(booking.SelectedHotel))
            sb.AppendLine($"• <b>الفندق / الإقامة:</b> {WebUtility.HtmlEncode(booking.SelectedHotel)}");
        sb.AppendLine($"• <b>حجز كابلز / متزوجين:</b> {(booking.IsCouples ? "نعم" : "لا")}");
        if (!string.IsNullOrWhiteSpace(booking.MarriageProofNote))
            sb.AppendLine($"• <b>إثبات الزواج:</b> {WebUtility.HtmlEncode(booking.MarriageProofNote)}");
        
        sb.AppendLine();
        sb.AppendLine("👤 <b>بيانات العميل للتواصل الفوري:</b>");
        sb.AppendLine($"• <b>الاسم:</b> {WebUtility.HtmlEncode(booking.CustomerName)}");
        sb.AppendLine($"• <b>رقم الهاتف:</b> <a href=\"tel:{booking.CustomerPhone}\">{booking.CustomerPhone}</a>");
        sb.AppendLine($"• <b>البريد الإلكتروني:</b> {WebUtility.HtmlEncode(booking.CustomerEmail)}");
        
        if (!string.IsNullOrWhiteSpace(booking.AdditionalDetails))
            sb.AppendLine($"• <b>ملاحظات خاصة:</b> {WebUtility.HtmlEncode(booking.AdditionalDetails)}");

        sb.AppendLine();
        sb.AppendLine("💰 <b>الحساب والأسعار:</b>");
        sb.AppendLine($"• <b>المبلغ الإجمالي:</b> {booking.TotalPrice:N0} ج.م");
        if (!string.IsNullOrWhiteSpace(booking.CouponCode))
            sb.AppendLine($"• <b>كود الخصم:</b> {booking.CouponCode} (خصم {booking.DiscountAmount:N0} ج.م)");
        sb.AppendLine($"• <b>كود الحجز:</b> #{booking.Id}");
        sb.AppendLine("━━━━━━━━━━━━━━━━━━");
        sb.AppendLine($"📲 <a href=\"{waLink}\"><b>مراسلة العميل على واتساب</b></a> | 📞 <a href=\"tel:{booking.CustomerPhone}\"><b>اتصال هاتفي مباشر</b></a>");

        var payload = new
        {
            chat_id = chatId,
            text = sb.ToString(),
            parse_mode = "HTML",
            disable_web_page_preview = true
        };

        var content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
        var response = await _httpClient.PostAsync($"https://api.telegram.org/bot{botToken}/sendMessage", content);

        if (response.IsSuccessStatusCode)
        {
            _logger.LogInformation("Telegram booking notification sent successfully for booking #{BookingId}", booking.Id);
        }
        else
        {
            var resBody = await response.Content.ReadAsStringAsync();
            _logger.LogWarning("Telegram notification returned status {StatusCode}: {Response}", response.StatusCode, resBody);
        }
    }

    private async Task SendEmailAlertAsync(Booking booking, string tripTitle)
    {
        var smtpHost = Environment.GetEnvironmentVariable("SMTP_HOST") ?? _configuration["Email:SmtpHost"];
        var smtpPortStr = Environment.GetEnvironmentVariable("SMTP_PORT") ?? _configuration["Email:SmtpPort"] ?? "587";
        var smtpUser = Environment.GetEnvironmentVariable("SMTP_USER") ?? _configuration["Email:SmtpUser"];
        var smtpPass = Environment.GetEnvironmentVariable("SMTP_PASS") ?? _configuration["Email:SmtpPass"];
        var toEmail = Environment.GetEnvironmentVariable("NOTIFICATION_EMAIL") ?? _configuration["Email:NotificationEmail"];

        if (string.IsNullOrWhiteSpace(smtpHost) || string.IsNullOrWhiteSpace(smtpUser) || string.IsNullOrWhiteSpace(toEmail))
        {
            _logger.LogInformation("Email booking alert skipped: SMTP credentials or NOTIFICATION_EMAIL not configured.");
            return;
        }

        int.TryParse(smtpPortStr, out var smtpPort);
        if (smtpPort == 0) smtpPort = 587;

        var travelDateStr = booking.TravelDate.HasValue 
            ? booking.TravelDate.Value.ToString("yyyy-MM-dd") 
            : "حسب المتاح";

        var cleanPhone = new string(booking.CustomerPhone.Where(char.IsDigit).ToArray());
        var waLink = cleanPhone.StartsWith("0") 
            ? $"https://wa.me/2{cleanPhone}" 
            : $"https://wa.me/{cleanPhone}";

        var htmlBody = $@"
<!DOCTYPE html>
<html dir='rtl' lang='ar'>
<head>
  <meta charset='utf-8'/>
  <style>
    body {{ font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; color: #1e293b; padding: 20px; }}
    .card {{ max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }}
    .header {{ background: linear-gradient(135deg, #071a33, #0a3871); color: #ffffff; padding: 24px; text-align: center; }}
    .title {{ font-size: 20px; font-weight: bold; margin: 0; color: #d4af37; }}
    .subtitle {{ font-size: 13px; opacity: 0.9; margin-top: 6px; }}
    .content {{ padding: 24px; }}
    .section-title {{ font-size: 15px; font-weight: bold; color: #0a3871; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; margin-top: 16px; margin-bottom: 12px; }}
    .data-table {{ width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 13px; }}
    .data-table td {{ padding: 8px 4px; border-bottom: 1px solid #f1f5f9; }}
    .label {{ color: #64748b; font-weight: 600; width: 35%; }}
    .value {{ font-weight: bold; color: #0f172a; }}
    .btn {{ display: inline-block; padding: 12px 20px; background-color: #25D366; color: #ffffff; text-decoration: none; border-radius: 10px; font-weight: bold; font-size: 13px; margin-right: 8px; }}
    .btn-call {{ background-color: #0284c7; }}
    .footer {{ text-align: center; font-size: 11px; color: #94a3b8; padding: 16px; border-top: 1px solid #f1f5f9; }}
  </style>
</head>
<body>
  <div class='card'>
    <div class='header'>
      <h2 class='title'>طلب حجز جديد • Joura Travel</h2>
      <div class='subtitle'>رقم الحجز: #{booking.Id} | {DateTime.UtcNow:yyyy-MM-dd HH:mm} UTC</div>
    </div>
    <div class='content'>
      <div class='section-title'>بيانات الرحلة</div>
      <table class='data-table'>
        <tr><td class='label'>الرحلة / الخدمة:</td><td class='value'>{WebUtility.HtmlEncode(tripTitle)}</td></tr>
        <tr><td class='label'>تاريخ السفر:</td><td class='value'>{travelDateStr}</td></tr>
        <tr><td class='label'>عدد الأفراد:</td><td class='value'>{booking.NumberOfPeople} فرد</td></tr>
        <tr><td class='label'>الفندق / الإقامة:</td><td class='value'>{WebUtility.HtmlEncode(booking.SelectedHotel)}</td></tr>
        <tr><td class='label'>حجز كابلز / متزوجين:</td><td class='value'>{(booking.IsCouples ? "نعم" : "لا")}</td></tr>
      </table>

      <div class='section-title'>بيانات العميل للتواصل</div>
      <table class='data-table'>
        <tr><td class='label'>اسم العميل:</td><td class='value'>{WebUtility.HtmlEncode(booking.CustomerName)}</td></tr>
        <tr><td class='label'>رقم الهاتف:</td><td class='value'><a href='tel:{booking.CustomerPhone}'>{booking.CustomerPhone}</a></td></tr>
        <tr><td class='label'>البريد الإلكتروني:</td><td class='value'>{WebUtility.HtmlEncode(booking.CustomerEmail)}</td></tr>
        <tr><td class='label'>ملاحظات خاصة:</td><td class='value'>{WebUtility.HtmlEncode(booking.AdditionalDetails ?? "لا يوجد")}</td></tr>
      </table>

      <div class='section-title'>الحساب والأسعار</div>
      <table class='data-table'>
        <tr><td class='label'>المبلغ الإجمالي:</td><td class='value' style='color:#0a3871; font-size:16px;'>{booking.TotalPrice:N0} ج.م</td></tr>
      </table>

      <div style='text-align: center; margin-top: 24px;'>
        <a href='{waLink}' class='btn'>مراسلة العميل عبر واتساب 💬</a>
        <a href='tel:{booking.CustomerPhone}' class='btn btn-call'>اتصال بالعميل 📞</a>
      </div>
    </div>
    <div class='footer'>
      تم إرسال هذا الإشعار تلقائياً من منصة Joura Travel
    </div>
  </div>
</body>
</html>";

        using var message = new MailMessage
        {
            From = new MailAddress(smtpUser, "Joura Travel Bookings"),
            Subject = $"طلب حجز جديد #{booking.Id} - {booking.CustomerName} ({tripTitle})",
            Body = htmlBody,
            IsBodyHtml = true
        };

        message.To.Add(toEmail);

        using var client = new SmtpClient(smtpHost, smtpPort)
        {
            EnableSsl = true,
            Credentials = new NetworkCredential(smtpUser, smtpPass)
        };

        await client.SendMailAsync(message);
        _logger.LogInformation("Email booking alert sent successfully to {ToEmail} for booking #{BookingId}", toEmail, booking.Id);
    }
}
