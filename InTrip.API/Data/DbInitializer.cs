using Microsoft.AspNetCore.Identity;
using InTrip.API.Models;

namespace InTrip.API.Data;

public static class DbInitializer
{
    public static async Task InitializeAsync(
        AppDbContext context,
        UserManager<ApplicationUser> userManager,
        RoleManager<IdentityRole> roleManager)
    {
        await context.Database.EnsureCreatedAsync();

        // 1. Seed Roles
        string[] roles = ["Admin", "User"];
        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
            {
                await roleManager.CreateAsync(new IdentityRole(role));
            }
        }

        // 2. Seed Admin User (Configurable via Environment Variables)
        var adminEmail = Environment.GetEnvironmentVariable("ADMIN_EMAIL") ?? "admin@jouratravel.com";
        var adminPassword = Environment.GetEnvironmentVariable("ADMIN_PASSWORD") ?? "AdminPassword123!";

        // Migrate legacy admin@intrip.com to new admin email if present
        var legacyAdmin = await userManager.FindByEmailAsync("admin@intrip.com");
        if (legacyAdmin != null && adminEmail != "admin@intrip.com")
        {
            legacyAdmin.Email = adminEmail;
            legacyAdmin.UserName = adminEmail;
            legacyAdmin.NormalizedEmail = adminEmail.ToUpperInvariant();
            legacyAdmin.NormalizedUserName = adminEmail.ToUpperInvariant();
            await userManager.UpdateAsync(legacyAdmin);
        }

        var adminUser = await userManager.FindByEmailAsync(adminEmail);
        if (adminUser == null)
        {
            adminUser = new ApplicationUser
            {
                UserName = adminEmail,
                Email = adminEmail,
                FullName = "Joura Administrator",
                EmailConfirmed = true,
                PhoneNumber = "01025924914"
            };
            var result = await userManager.CreateAsync(adminUser, adminPassword);
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(adminUser, "Admin");
            }
        }

        // 3. Seed Demo User
        var userEmail = "user@jouratravel.com";

        // Migrate legacy user@intrip.com to new user email if present
        var legacyUser = await userManager.FindByEmailAsync("user@intrip.com");
        if (legacyUser != null && userEmail != "user@intrip.com")
        {
            legacyUser.Email = userEmail;
            legacyUser.UserName = userEmail;
            legacyUser.NormalizedEmail = userEmail.ToUpperInvariant();
            legacyUser.NormalizedUserName = userEmail.ToUpperInvariant();
            await userManager.UpdateAsync(legacyUser);
        }

        var demoUser = await userManager.FindByEmailAsync(userEmail);
        if (demoUser == null)
        {
            demoUser = new ApplicationUser
            {
                UserName = userEmail,
                Email = userEmail,
                FullName = "سارة أحمد",
                EmailConfirmed = true,
                PhoneNumber = "01234567890"
            };
            var result = await userManager.CreateAsync(demoUser, "UserPassword123!");
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(demoUser, "User");
            }
        }

        // 3.1 Seed Personal User (ko.norsn.1999@gmail.com)
        var personalEmail = "ko.norsn.1999@gmail.com";
        var personalUser = await userManager.FindByEmailAsync(personalEmail);
        if (personalUser == null)
        {
            personalUser = new ApplicationUser
            {
                UserName = personalEmail,
                Email = personalEmail,
                FullName = "نوران عماد",
                EmailConfirmed = true,
                PhoneNumber = "01025924914"
            };
            var result = await userManager.CreateAsync(personalUser, "UserPassword123!");
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(personalUser, "User");
            }
        }

        // 4. Seed Categories
        if (!context.Categories.Any())
        {
            var categories = new List<Category>
            {
                new() { Name = "شواطئ ومصايف", Slug = "beach-summer", Icon = "Sun" },
                new() { Name = "سفاري ومغامرات", Slug = "safari-adventure", Icon = "Compass" },
                new() { Name = "رحلات اليوم الواحد", Slug = "day-trips", Icon = "Clock" },
                new() { Name = "سياحة ثقافية ونوبية", Slug = "cultural-heritage", Icon = "Landmark" },
                new() { Name = "رحلات دينية وعمرة", Slug = "religious-trips", Icon = "Moon" }
            };
            context.Categories.AddRange(categories);
            await context.SaveChangesAsync();
        }

        // 5. Seed Destinations
        if (!context.Destinations.Any())
        {
            var destinations = new List<Destination>
            {
                new()
                {
                    Name = "دهب",
                    Slug = "dahab",
                    ImageUrl = "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
                    Description = "مدينة الاسترخاء والغوص، البلو هول، والثري بولز ووادي جني."
                },
                new()
                {
                    Name = "سيوة",
                    Slug = "siwa",
                    ImageUrl = "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
                    Description = "واحة الهدوء، بحيرات الملح، بحر الرمال الأعظم، وعيون كليوباترا الطبيعية."
                },
                new()
                {
                    Name = "شرم الشيخ",
                    Slug = "sharm-el-sheikh",
                    ImageUrl = "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80",
                    Description = "عاصمة السياحة الترفيهية، محمية رأس محمد، وسهرات خليج نعمة."
                },
                new()
                {
                    Name = "أسوان والنوبة",
                    Slug = "aswan-nubia",
                    ImageUrl = "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80",
                    Description = "سحر النيل، البيوت النوبية الملونة، جزيرة النباتات ومعبد فيلة."
                },
                new()
                {
                    Name = "الغردقة",
                    Slug = "hurghada",
                    ImageUrl = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
                    Description = "رحلات اليخوت الفاخرة، جزيرة الجفتون، والأنشطة المائية المتنوعة."
                },
                new()
                {
                    Name = "الفيوم",
                    Slug = "fayoum",
                    ImageUrl = "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
                    Description = "وادي الحيتان، بحيرة قارون، والتزلج على الرمال الساحرة."
                }
            };
            context.Destinations.AddRange(destinations);
            await context.SaveChangesAsync();
        }

        // 6. Seed Trips
        if (!context.Trips.Any())
        {
            var dahabDest = context.Destinations.First(d => d.Slug == "dahab");
            var siwaDest = context.Destinations.First(d => d.Slug == "siwa");
            var sharmDest = context.Destinations.First(d => d.Slug == "sharm-el-sheikh");
            var aswanDest = context.Destinations.First(d => d.Slug == "aswan-nubia");
            var hurghadaDest = context.Destinations.First(d => d.Slug == "hurghada");
            var fayoumDest = context.Destinations.First(d => d.Slug == "fayoum");

            var beachCat = context.Categories.First(c => c.Slug == "beach-summer");
            var safariCat = context.Categories.First(c => c.Slug == "safari-adventure");
            var dayCat = context.Categories.First(c => c.Slug == "day-trips");
            var cultCat = context.Categories.First(c => c.Slug == "cultural-heritage");

            var trips = new List<Trip>
            {
                new()
                {
                    Title = "مغامرة دهب والبلو هول وثري بولز",
                    Slug = "dahab-blue-hole-adventure",
                    ShortDescription = "3 أيام / ليلتين في قلب دهب مع سنوركلينج البلو هول وسهرة بدوية في وادي جني.",
                    Description = "استمتع بأجمل 3 أيام في دهب مدينة السلام والروقان. البرنامج يشمل الإقامة في فندق مميز، رحلة سفاري البلو هول الأشهر عالمياً للغطس والسنوركلينج، زيارة محمية الثري بولز، وجولة حرة في الممشى السياحي مع سهرة بدوية وعشاء تحت النجوم.",
                    Price = 2450,
                    OriginalPrice = 2950,
                    DurationDays = 3,
                    DurationNights = 2,
                    MainImageUrl = "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80",
                    GalleryImages = "[\"https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80\",\"https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80\"]",
                    DestinationId = dahabDest.Id,
                    CategoryId = beachCat.Id,
                    StartDate = DateTime.UtcNow.AddDays(7),
                    EndDate = DateTime.UtcNow.AddDays(10),
                    MaxSeats = 30,
                    AvailableSeats = 18,
                    IsFeatured = true,
                    Itinerary = "[{\"day\":1,\"title\":\"الوصول والتسكين وجولة الممشى\",\"details\":\"الوصول صباحاً إلى دهب والتسكين في الفندق، وقت للاسترخاء على المسبح ثم جولة مسائية حرة في الممشى السياحي.\"},{\"day\":2,\"title\":\"مغامرة البلو هول ووادي جني\",\"details\":\"التحرك بسيارات الدفع الرباعي إلى البلو هول للسنوركلينج، ثم التوجه إلى وادي جني للاستمتاع بالسهرة البدوية والعشاء.\"},{\"day\":3,\"title\":\"الثري بولز والعودة\",\"details\":\"صباح ممتع في الثري بولز لممارسة الرياضات المائية ثم الاستعداد للعودة للقاهرة مساءً.\"}]",
                    Included = "[\"الانتقالات بأتوبيسات سياحية حديثة مكيفة\",\"الإقامة بفندق مميز شامل الإفطار\",\"مرشد سياحي مرافق طوال الرحلة\",\"رحلة البلو هول وسيارات السفاري\",\"السهرة البدوية والعشاء\"]",
                    Excluded = "[\"أدوات السنوركلينج والدايفينج\",\"الأنشطة الاختيارية\",\"المصروفات الشخصية\"]",
                    MeetingPoint = "ميدان التحرير / مدينة نصر (أمام نادي السكة)",
                    CreatedAt = DateTime.UtcNow
                },
                new()
                {
                    Title = "سحر واحة الغروب وبحيرات الملح في سيوة",
                    Slug = "siwa-oasis-magic",
                    ShortDescription = "4 أيام / 3 ليالي في واحة سيوة الأسطورية، بحيرات الملح العائمة وسفاري بحر الرمال الأعظم.",
                    Description = "اكتشف روعة واحة سيوة وتاريخها العريق. عش تجربة الطفو على بحيرات الملح الكريستالية، وزيارة جبل الموتى، معبد الإسكندر الأكبر، والاستحمام في عين كليوباترا الدافئة مع مغامرة سفاري بسيارات 4x4 في بحر الرمال الأعظم والتخييم البدوي.",
                    Price = 3600,
                    OriginalPrice = 4200,
                    DurationDays = 4,
                    DurationNights = 3,
                    MainImageUrl = "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=80",
                    GalleryImages = "[\"https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80\"]",
                    DestinationId = siwaDest.Id,
                    CategoryId = safariCat.Id,
                    StartDate = DateTime.UtcNow.AddDays(14),
                    EndDate = DateTime.UtcNow.AddDays(18),
                    MaxSeats = 25,
                    AvailableSeats = 9,
                    IsFeatured = true,
                    Itinerary = "[{\"day\":1,\"title\":\"الوصول وزيارة قلعة شالي وعين كليوباترا\",\"details\":\"الوصول واستلام الغرف وزيارة أطلال مدينة شالي القديمة ثم السباحة في عين كليوباترا ومتابعة الغروب من جزيرة فطناس.\"},{\"day\":2,\"title\":\"بحيرات الملح وجبل الدكرور\",\"details\":\"زيارة بحيرات الملح الخيالية والاسترخاء والطفو، ثم زيارة جبل الدكرور وجبل الموتى.\"},{\"day\":3,\"title\":\"سفاري بحر الرمال والتزلج على الرمال\",\"details\":\"مغامرة دفع رباعي، تزلج على الرمال (Sandboarding)، بحيرة المياه الساخنة الباردة، وعشاء بدوي مشوي أبو ردمة تحت النجوم.\"},{\"day\":4,\"title\":\"التسوق من سوق سيوة والعودة\",\"details\":\"شراء التمور والزيتون والمنتجات الحرفية السيوية ثم العودة.\"]",
                    Included = "[\"الانتقالات ذهاب وعودة بأتوبيسات VIP\",\"إقامة كاملة 3 ليالي\",\"جميع المزارات المذكورة وتذاكر الدخول\",\"سفاري بحر الرمال الأعظم بسيارات 4x4\",\"عشاء سيوى تقليدي\"]",
                    Excluded = "[\"المشروبات الإضافية\",\"التسوق الخاص\"]",
                    MeetingPoint = "ميدان عبد المنعم رياض / رمسيس",
                    CreatedAt = DateTime.UtcNow
                },
                new()
                {
                    Title = "عطلة الاستجمام واليخوت بشرم الشيخ",
                    Slug = "sharm-el-sheikh-yacht-luxury",
                    ShortDescription = "4 أيام / 3 ليالي في منتجع 5 نجوم مع رحلة يخت فاخرة لمحمية رأس محمد وجزيرة تيران.",
                    Description = "استمتع بأفخم إجازة في شرم الشيخ. إقامة شاملة الإفطار والغداء والعشاء والمشروبات (Hard All-Inclusive)، بالإضافة لرحلة يخت يوم كامل لزيارة الشعاب المرجانية الساحرة في رأس محمد وجولة سوهو سكوير.",
                    Price = 4800,
                    OriginalPrice = 5500,
                    DurationDays = 4,
                    DurationNights = 3,
                    MainImageUrl = "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=80",
                    GalleryImages = "[]",
                    DestinationId = sharmDest.Id,
                    CategoryId = beachCat.Id,
                    StartDate = DateTime.UtcNow.AddDays(5),
                    EndDate = DateTime.UtcNow.AddDays(9),
                    MaxSeats = 40,
                    AvailableSeats = 22,
                    IsFeatured = true,
                    Itinerary = "[{\"day\":1,\"title\":\"الاستقبال والتسكين بالمنتجع\",\"details\":\"الوصول والتسكين، الاستمتاع بشاطئ الفندق والمسابح، وجولة مسائية في خليج نعمة.\"},{\"day\":2,\"title\":\"رحلة اليخت ومحمية رأس محمد\",\"details\":\"الإبحار باليخت وقضاء يوم كامل مع وجبة غداء بحرية وسنوركلينج بين أندر الأسماك الملونة.\"},{\"day\":3,\"title\":\"سوهو سكوير وسفاري الموتوسيكلات\",\"details\":\"صباح حر على الشاطئ، ومساءً رحلة بيتش باجي اختيارية بالصحراء ثم زيارة سوهو سكوير.\"},{\"day\":4,\"title\":\"الراحة والاستعداد للمغادرة\",\"details\":\"تناول الإفطار وتسجيل الخروج ثم المغادرة.\"}]",
                    Included = "[\"إقامة 4 نجوم ديلوكس All-Inclusive\",\"انتقالات مكيفة\",\"رحلة اليخت مع وجبة الغداء والمشروبات\",\"إشراف كامل\"]",
                    Excluded = "[\"رحلة البيتش باجي الاختيارية\",\"رسوم دخول المحمية البحرية\"]",
                    MeetingPoint = "ألماظة / هليوبوليس",
                    CreatedAt = DateTime.UtcNow
                },
                new()
                {
                    Title = "سحر النوبة والقرية النوبية ومعابد أسوان",
                    Slug = "aswan-nubian-magic",
                    ShortDescription = "3 أيام / ليلتين بين ألوان بيوت النوبة المبهجة، معبد فيلة، وجزيرة هيسا بالنيل.",
                    Description = "رحلة أصيلة في قلب الصعيد والنوبة. عش بين أطيب ناس في غرب سهيل، واستمتع بجولة نيلية بالفلوكة وزيارة معبد فيلة والسد العالي ومتحف النوبة.",
                    Price = 3200,
                    OriginalPrice = 3800,
                    DurationDays = 3,
                    DurationNights = 2,
                    MainImageUrl = "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1000&q=80",
                    GalleryImages = "[]",
                    DestinationId = aswanDest.Id,
                    CategoryId = cultCat.Id,
                    StartDate = DateTime.UtcNow.AddDays(20),
                    EndDate = DateTime.UtcNow.AddDays(23),
                    MaxSeats = 20,
                    AvailableSeats = 14,
                    IsFeatured = false,
                    Itinerary = "[{\"day\":1,\"title\":\"الوصول والتسكين بالبيت النوبي\",\"details\":\"الوصول لأسوان بالقطار، ركوب اللنش لقرية غرب سهيل والتسكين في فندق نوبي تقليدي ملون.\"},{\"day\":2,\"title\":\"معبد فيلة وجزيرة النباتات\",\"details\":\"زيارة معبد فيلة في جزيرة إجيليكا، وجولة بمتحف النوبة وحفلة فلكلورية نوبية مسائية.\"},{\"day\":3,\"title\":\"السد العالي والتسوق والعودة\",\"details\":\"زيارة السد العالي والتسوق من البازار النوبي ثم التحرك لمحطة القطار.\"}]",
                    Included = "[\"الإقامة في فندق نوبي فاخر\",\"الانتقالات الداخلية واللنشات النيلية\",\"تذاكر دخول معبد فيلة والسد العالي\",\"مرشد سياحي معتمد\"]",
                    Excluded = "[\"تذاكر قطار النوم أو الطيران (يمكن تنسيقها إضافياً)\",\"المشتريات الخاصة\"]",
                    MeetingPoint = "محطة قطار أسوان",
                    CreatedAt = DateTime.UtcNow
                },
                new()
                {
                    Title = "يوم المغامرة الكامل بالفيوم ووادي الريان",
                    Slug = "fayoum-one-day-adventure",
                    ShortDescription = "رحلة اليوم الواحد: شلالات وادي الريان، التزلج على الرمال، قعدة بدوية وحرب ألوان.",
                    Description = "اخرج من ضغط الأسبوع في أحلى يوم مغامرة! نزور شلالات وادي الريان، بحيرة قارون، تزلج على الرمال الساحرة، قعدة بدوية مع مارشميلو على النار والشاي البدوي على الفحم.",
                    Price = 650,
                    OriginalPrice = 850,
                    DurationDays = 1,
                    DurationNights = 0,
                    MainImageUrl = "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80",
                    GalleryImages = "[]",
                    DestinationId = fayoumDest.Id,
                    CategoryId = dayCat.Id,
                    StartDate = DateTime.UtcNow.AddDays(3),
                    EndDate = DateTime.UtcNow.AddDays(3),
                    MaxSeats = 45,
                    AvailableSeats = 15,
                    IsFeatured = false,
                    Itinerary = "[{\"day\":1,\"title\":\"برنامج اليوم الكامل\",\"details\":\"التحرك 7 صباحاً من القاهرة، الوصول لوادي الريان وركوب الفلوكة، التزلج على الرمال، وجبة غداء مشويات على الفحم، كامب فاير مع الشاي والشواء، والعودة 10 مساءً.\"}]",
                    Included = "[\"الانتقالات ذهاب وعودة بأتوبيس مكيف\",\"وجبة غداء مشويات كاملة\",\"أدوات التزلج على الرمال\",\"رسوم المحمية ومعدات الحفلة\"]",
                    Excluded = "[\"ركوب الخيل أو الباراموتور (اختياري)\"]",
                    MeetingPoint = "ميدان الرماية / الجيزة",
                    CreatedAt = DateTime.UtcNow
                }
            };

            context.Trips.AddRange(trips);
            await context.SaveChangesAsync();

            // 7. Seed Sample Bookings
            var firstTrip = context.Trips.First();
            context.Bookings.Add(new Booking
            {
                TripId = firstTrip.Id,
                UserId = demoUser.Id,
                CustomerName = demoUser.FullName,
                CustomerEmail = demoUser.Email!,
                CustomerPhone = "01234567890",
                NumberOfPeople = 2,
                TotalPrice = firstTrip.Price * 2,
                BookingDate = DateTime.UtcNow.AddDays(-2),
                TravelDate = firstTrip.StartDate,
                Status = "Confirmed",
                Notes = "نفضل مقاعد في الأمام إن أمكن"
            });

            // Sample pending booking
            context.Bookings.Add(new Booking
            {
                TripId = trips[1].Id,
                CustomerName = "محمود حسن",
                CustomerEmail = "mahmoud@example.com",
                CustomerPhone = "01122334455",
                NumberOfPeople = 3,
                TotalPrice = trips[1].Price * 3,
                BookingDate = DateTime.UtcNow.AddHours(-5),
                TravelDate = trips[1].StartDate,
                Status = "Pending",
                Notes = "طلب سرير إضافي للطفل"
            });

            // 8. Seed Sample Reviews
            context.Reviews.AddRange(new List<Review>
            {
                new()
                {
                    TripId = firstTrip.Id,
                    AuthorName = "كريم سامي",
                    Rating = 5,
                    Comment = "أجمل رحلة لدهب طلعتها في حياتي، التنظيم والمشرفين كانوا محترمين جداً والمواعيد بالدقيقة!",
                    CreatedAt = DateTime.UtcNow.AddDays(-10)
                },
                new()
                {
                    TripId = firstTrip.Id,
                    AuthorName = "نورهان يحيى",
                    Rating = 5,
                    Comment = "سهرة وادي جني كانت ساحرة والأكل كان تحفة. بجد إن تريب أحسن شركة سياحة.",
                    CreatedAt = DateTime.UtcNow.AddDays(-5)
                }
            });

            await context.SaveChangesAsync();
        }
    }
}
