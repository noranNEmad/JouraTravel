using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using InTrip.API.Data;
using InTrip.API.Models;

namespace InTrip.API.Controllers;

public class ChatMessageRequest
{
    public string Message { get; set; } = string.Empty;
}

public class ChatTripSuggestion
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int DurationDays { get; set; }
    public string DestinationName { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
}

public class ChatResponse
{
    public string Reply { get; set; } = string.Empty;
    public List<ChatTripSuggestion> RecommendedTrips { get; set; } = new();
    public List<string> Suggestions { get; set; } = new();
    public string? ActionUrl { get; set; }
    public string? ActionText { get; set; }
}

[ApiController]
[Route("api/[controller]")]
[EnableRateLimiting("chat-limiter")]
public class ChatController : ControllerBase
{
    private readonly AppDbContext _context;

    public ChatController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<ActionResult<ChatResponse>> SendMessage([FromBody] ChatMessageRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Message))
        {
            return BadRequest("Message cannot be empty.");
        }

        var text = request.Message.Trim().ToLower();
        var allTrips = await _context.Trips
            .Include(t => t.Destination)
            .Include(t => t.Category)
            .Take(20)
            .ToListAsync();

        var response = new ChatResponse();

        // 1. Contact / WhatsApp / Phone inquiry
        if (text.Contains("رقم") || text.Contains("تواصل") || text.Contains("تليفون") || text.Contains("واتس") || text.Contains("اتصال") || text.Contains("phone") || text.Contains("contact"))
        {
            response.Reply = "يسعدنا دائماً خدمتك والرد على كافة استفساراتك على مدار الساعة! 📞✨\n\n" +
                             "• الهاتف والحجز: +20 10 25924914 (01025924914)\n" +
                             "• خدمة الواتساب الفورية: متوفرة للرد والمتابعة وحجز المقاعد\n" +
                             "• صفحاتنا الرسمية: فيسبوك وإنستجرام Joura Travel";
            response.ActionUrl = "https://wa.me/201025924914";
            response.ActionText = "تواصل واتساب الآن 💬";
            response.Suggestions = new List<string> { "رحلات شرم الشيخ", "برامج العمرة", "كوبونات الخصم" };
            return Ok(response);
        }

        // 2. Umrah & Hajj inquiry
        if (text.Contains("عمر") || text.Contains("حج") || text.Contains("مكه") || text.Contains("مكة") || text.Contains("مدينه") || text.Contains("مدينة") || text.Contains("حرم") || text.Contains("ديني") || text.Contains("umrah") || text.Contains("hajj"))
        {
            response.Reply = "تقبل الله منا ومنكم صالح الأعمال! 🕋🕌 تقدم Joura Travel باقة من أرقى وأفضل برامج العمرة والحج:\n\n" +
                             "1. عمرة منتصف رجب (10 أيام / 9 ليالي) - فنادق 4 و 5 نجوم قريبة من الحرم\n" +
                             "2. عمرة رجبية ورأس السنة شعبان (10 أيام) - إشراف ديني وطيران مباشر\n" +
                             "3. عمرة شعبان ورمضان المبارك (15 يوم) - أفضل مواعيد وخدمات VIP\n" +
                             "4. رحلات الحج (فاخر واقتصادي) مع مخيمات مكيفة بمنى وعرفات وتأشيرة الحج الرسمية.\n\n" +
                             "البرامج تشمل: تذاكر الطيران، التأشيرات والباركود، الإقامة الفندقية، والتنقلات بأحدث الباصات المكيفة.";
            response.ActionUrl = "https://wa.me/201025924914?text=" + Uri.EscapeDataString("مرحبا، أود الاستفسار عن تفاصيل وأسعار برامج العمرة والحج");
            response.ActionText = "حجز استشارة عمرة عبر واتساب 🕋";
            response.Suggestions = new List<string> { "أسعار العمرة", "رحلات شرم الشيخ", "حجز طيران وتأشيرة" };
            return Ok(response);
        }

        // 3. Flights & Visas inquiry
        if (text.Contains("طيران") || text.Contains("تأشير") || text.Contains("تاشير") || text.Contains("فيزا") || text.Contains("flight") || text.Contains("visa") || text.Contains("تذكرة") || text.Contains("تذاكر"))
        {
            response.Reply = "نوفر لك أفضل أسعار حجز تذاكر الطيران على جميع الخطوط الدولية والداخلية، بالإضافة إلى استخراج التأشيرات السياحية والتجارية بسرعة واحترافية! ✈️🌍\n\n" +
                             "• حجز ذهاب وعودة أو اتجاه واحد أو وجهات متعددة\n" +
                             "• تأشيرات السعودية، الإمارات، تركيا، شينجن، ووجهات العالم\n" +
                             "• أسعار خاصة للمجموعات والرحلات العائلية مع تأمين السفر الدولي.";
            response.ActionUrl = "https://wa.me/201025924914?text=" + Uri.EscapeDataString("مرحبا، أود الاستفسار عن حجز طيران أو استخراج تأشيرة");
            response.ActionText = "طلب استفسار طيران وتأشيرات ✈️";
            response.Suggestions = new List<string> { "رحلات دهب وشرم", "برامج العمرة", "أرقام التواصل" };
            return Ok(response);
        }

        // 4. Discounts / Coupon inquiry
        if (text.Contains("خصم") || text.Contains("كوبون") || text.Contains("كود") || text.Contains("عرض") || text.Contains("discount") || text.Contains("promo"))
        {
            response.Reply = "أهلاً بك! 🎉 لدينا حالياً عروض وخصومات مميزة على رحلات الموسم:\n\n" +
                             "• استخدم كوبون: INTRIP10 للحصول على خصم فوري 10% على رحلات الشواطئ والسفاري الداخلية!\n" +
                             "• خصومات إضافية للعائلات والمجموعات الأكثر من 4 أفراد.\n" +
                             "تستطيع كتابة الكود مباشرة داخل نافذة حجز أي رحلة لتطبيق الخصم فوراً.";
            response.Suggestions = new List<string> { "رحلات شرم الشيخ", "رحلات دهب", "رحلة سيوة" };
            return Ok(response);
        }

        // 5. Specific destination queries
        string[] destinations = { "شرم", "دهب", "سيوة", "اقصر", "أسوان", "اسوان", "فيوم", "ريان", "طابا", "نويبع", "الغردقة" };
        var matchedDest = destinations.FirstOrDefault(d => text.Contains(d));

        if (matchedDest != null)
        {
            var matchedTrips = allTrips.Where(t =>
                t.Title.Contains(matchedDest) ||
                t.Description.Contains(matchedDest) ||
                (t.Destination != null && t.Destination.Name.Contains(matchedDest))
            ).ToList();

            if (matchedTrips.Any())
            {
                response.Reply = $"إليك أفضل رحلات وعروضنا الحالية لوجهة ({matchedDest}) مع جورا ترافيل! 🏖️✨ رحلاتنا تشمل إقامة فندقية فاخرة، انتقالات مكيفة، وجولات وأنشطة ممتعة.";
                response.RecommendedTrips = matchedTrips.Take(3).Select(t => new ChatTripSuggestion
                {
                    Id = t.Id,
                    Title = t.Title,
                    Price = t.Price,
                    DurationDays = t.DurationDays,
                    DestinationName = t.Destination?.Name ?? "مصر",
                    ImageUrl = t.MainImageUrl
                }).ToList();
                response.Suggestions = new List<string> { "ما هي الفنادق المتاحة؟", "هل السعر شامل الانتقالات؟", "التواصل مع خدمة العملاء" };
                return Ok(response);
            }
        }

        // 6. General / Trip recommendation fallback
        var topTrips = allTrips.Take(3).ToList();
        response.Reply = "مرحباً بك في Joura Travel! 🌟 يسعدني دائماً إرشادك لأجمل رحلات مصر وعروض العمرة والطيران. إليك بعض من أكثر رحلاتنا طلباً وإقبالاً من المسافرين:";
        response.RecommendedTrips = topTrips.Select(t => new ChatTripSuggestion
        {
            Id = t.Id,
            Title = t.Title,
            Price = t.Price,
            DurationDays = t.DurationDays,
            DestinationName = t.Destination?.Name ?? "مصر",
            ImageUrl = t.MainImageUrl
        }).ToList();
        response.Suggestions = new List<string> { "عروض رحلات دهب", "برامج العمرة والحج", "حجز طيران وتأشيرة", "رقم خدمة العملاء" };

        return Ok(response);
    }
}
