using System.Text;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using InTrip.API.Data;
using InTrip.API.Models;
using InTrip.API.Services;

// 0. Load Environment Variables from .env file if available
var envFiles = new[] 
{ 
    Path.Combine(Directory.GetCurrentDirectory(), ".env"),
    Path.Combine(Directory.GetCurrentDirectory(), "..", ".env")
};
foreach (var file in envFiles)
{
    if (File.Exists(file))
    {
        foreach (var line in File.ReadAllLines(file))
        {
            var trimmed = line.Trim();
            if (string.IsNullOrWhiteSpace(trimmed) || trimmed.StartsWith("#")) continue;
            var parts = trimmed.Split('=', 2);
            if (parts.Length == 2)
            {
                var k = parts[0].Trim();
                var v = parts[1].Trim().Trim('"', '\'');
                if (string.IsNullOrEmpty(Environment.GetEnvironmentVariable(k)))
                {
                    Environment.SetEnvironmentVariable(k, v);
                }
            }
        }
        break;
    }
}

var builder = WebApplication.CreateBuilder(args);

// Configure Forwarded Headers to extract real client IP behind reverse proxies (e.g. Vercel)
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    // Clear default loopback network/proxy restrictions so proxy headers from Vercel are accepted
    options.KnownIPNetworks.Clear();
    options.KnownProxies.Clear();
});

// 1. High-Security Database Configuration
var dbProvider = Environment.GetEnvironmentVariable("DATABASE_PROVIDER") 
    ?? builder.Configuration.GetValue<string>("DatabaseProvider") 
    ?? "Sqlite";

var connectionString = Environment.GetEnvironmentVariable("DEFAULT_CONNECTION")
    ?? Environment.GetEnvironmentVariable("SQLITE_CONNECTION_STRING")
    ?? (dbProvider == "PostgreSQL" 
        ? builder.Configuration.GetConnectionString("DefaultConnection")
        : builder.Configuration.GetConnectionString("SqliteConnection"));

builder.Services.AddDbContext<AppDbContext>(options =>
{
    if (dbProvider == "PostgreSQL")
    {
        options.UseNpgsql(connectionString);
    }
    else
    {
        options.UseSqlite(connectionString);
    }
});

// 2. High-Security Identity & Lockout Policy
builder.Services.AddIdentity<ApplicationUser, IdentityRole>(options =>
{
    // Password Complexity
    options.Password.RequireDigit = true;
    options.Password.RequireLowercase = false;
    options.Password.RequireUppercase = false;
    options.Password.RequireNonAlphanumeric = false;
    options.Password.RequiredLength = 6;
    options.User.RequireUniqueEmail = true;

    // Brute-force Lockout Protection
    options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(15);
    options.Lockout.MaxFailedAccessAttempts = 5;
    options.Lockout.AllowedForNewUsers = true;
})
.AddEntityFrameworkStores<AppDbContext>()
.AddDefaultTokenProviders();

// 3. JWT Authentication Security
var jwtKey = Environment.GetEnvironmentVariable("JWT_KEY")
    ?? builder.Configuration["Jwt:Key"] 
    ?? "InTrip_Super_Secret_Key_For_Jwt_Auth_2026_Minimum_32_Chars_Long!";

if (jwtKey.Length < 32)
{
    throw new InvalidOperationException("Security Error: JWT Key must be at least 32 characters long.");
}

var key = Encoding.UTF8.GetBytes(jwtKey);

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.RequireHttpsMetadata = false;
    options.SaveToken = true;
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(key),
        ValidateIssuer = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"] ?? "InTrip.API",
        ValidateAudience = true,
        ValidAudience = builder.Configuration["Jwt:Audience"] ?? "InTrip.Client",
        ValidateLifetime = true,
        ClockSkew = TimeSpan.Zero
    };
});

// 4. Rate Limiting Protection (Anti-DDoS & Anti-Brute-Force)
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    // Global policy: 120 requests per minute per IP
    options.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(httpContext =>
    {
        var clientIp = httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";
        return RateLimitPartition.GetFixedWindowLimiter(clientIp, _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = 120,
            Window = TimeSpan.FromMinutes(1),
            QueueLimit = 0
        });
    });

    // Auth Strict Limiter: 5 attempts per minute per IP specifically (anti brute force)
    options.AddPolicy("auth-strict", httpContext =>
    {
        var clientIp = httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";
        return RateLimitPartition.GetFixedWindowLimiter(clientIp, _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = 5,
            Window = TimeSpan.FromMinutes(1),
            QueueLimit = 0
        });
    });

    // Chat / AI Limiter: 20 messages per minute per IP
    options.AddPolicy("chat-limiter", httpContext =>
    {
        var clientIp = httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";
        return RateLimitPartition.GetFixedWindowLimiter(clientIp, _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = 20,
            Window = TimeSpan.FromMinutes(1),
            QueueLimit = 0
        });
    });
});

// 5. Hardened CORS Configuration (OWASP & Security Checklist Compliance)
var defaultOrigins = "http://localhost:3000,http://localhost:5173,http://127.0.0.1:3000,https://joura-travel-zeta.vercel.app,https://joura-travel.vercel.app";
var allowedOrigins = (Environment.GetEnvironmentVariable("ALLOWED_ORIGINS") ?? defaultOrigins)
    .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);

builder.Services.AddCors(options =>
{
    options.AddPolicy("StrictCors", policy =>
    {
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .WithMethods("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS")
              .AllowCredentials();
    });
});

// 6. Booking Notification Services (Telegram & Email)
builder.Services.AddHttpClient("TelegramNotifier");
builder.Services.AddScoped<INotificationService, NotificationService>();

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
    });

builder.Services.AddEndpointsApiExplorer();

var app = builder.Build();

// Must be the first middleware so RemoteIpAddress reflects the actual client, not reverse proxies
app.UseForwardedHeaders();

// 6. Security Headers Middleware (OWASP Hardening)
app.Use(async (context, next) =>
{
    // Prevent Clickjacking
    context.Response.Headers.Append("X-Frame-Options", "DENY");
    // Prevent MIME-type Sniffing
    context.Response.Headers.Append("X-Content-Type-Options", "nosniff");
    // Prevent Cross-Site Scripting (XSS)
    context.Response.Headers.Append("X-XSS-Protection", "1; mode=block");
    // Referrer Policy
    context.Response.Headers.Append("Referrer-Policy", "strict-origin-when-cross-origin");
    // Restrict permissions
    context.Response.Headers.Append("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    // Content Security Policy
    context.Response.Headers.Append("Content-Security-Policy", 
        "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https: blob:; media-src 'self' https: blob:; frame-src 'self' https://www.facebook.com https://www.youtube-nocookie.com https://www.youtube.com; connect-src 'self' http://localhost:* ws://localhost:* https://*.runasp.net http://*.runasp.net https://*.fbcdn.net https://api.open-meteo.com;");

    // Remove Server signature headers for information disclosure protection
    context.Response.Headers.Remove("Server");
    context.Response.Headers.Remove("X-Powered-By");

    await next();
});

// 7. Seed Database
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    try
    {
        var context = services.GetRequiredService<AppDbContext>();
        var userManager = services.GetRequiredService<UserManager<ApplicationUser>>();
        var roleManager = services.GetRequiredService<RoleManager<IdentityRole>>();
        await DbInitializer.InitializeAsync(context, userManager, roleManager);
    }
    catch (Exception ex)
    {
        var logger = services.GetRequiredService<ILogger<Program>>();
        logger.LogError(ex, "An error occurred while seeding the database.");
    }
}

// 8. Pipeline middlewares
if (!app.Environment.IsDevelopment())
{
    // Security: Prevent stack trace leakage in production (OWASP Error Handling)
    app.UseExceptionHandler(errorApp =>
    {
        errorApp.Run(async context =>
        {
            context.Response.StatusCode = StatusCodes.Status500InternalServerError;
            context.Response.ContentType = "application/json; charset=utf-8";

            var exceptionFeature = context.Features.Get<Microsoft.AspNetCore.Diagnostics.IExceptionHandlerPathFeature>();
            if (exceptionFeature?.Error != null)
            {
                var logger = context.RequestServices.GetRequiredService<ILogger<Program>>();
                logger.LogError(exceptionFeature.Error, "Security Alert: Internal Server Error on path {Path}", exceptionFeature.Path);
            }

            await context.Response.WriteAsJsonAsync(new
            {
                message = "حدث خطأ غير متوقع في الخادم. تم تسجيل العملية للمراجعة.",
                status = 500
            });
        });
    });

    // Security: Strict Transport Security (HSTS) & HTTPS enforcement in production
    app.UseHsts();
    app.UseHttpsRedirection();
}

app.UseRateLimiter();
app.UseCors("StrictCors");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();

// Make Program accessible to integration test WebApplicationFactory
public partial class Program { }
