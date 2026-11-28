using FluentAssertions;
using Xunit;

namespace InTrip.Tests.UnitTests;

public class TripPricingAndCouponTests
{
    [Theory]
    [InlineData("JOURA10", 2500, 250)]
    [InlineData("jourA10", 1000, 100)]
    [InlineData("INTRIP10", 3000, 300)]
    [InlineData("WELCOME", 2500, 200)]
    [InlineData("INVALID_CODE", 2500, 0)]
    [InlineData("", 2500, 0)]
    public void CalculateCouponDiscount_ShouldReturnExpectedDiscount(string couponCode, decimal subtotal, decimal expectedDiscount)
    {
        // Arrange & Act
        var discount = ApplyCoupon(couponCode, subtotal);

        // Assert
        discount.Should().Be(expectedDiscount);
    }

    [Fact]
    public void CalculateBookingTotal_WithGuestsAndCoupon_ShouldCalculateAccurately()
    {
        // Arrange
        decimal tripPricePerPerson = 2450m;
        int numberOfGuests = 2;
        decimal hotelUpgradePerPerson = 500m;
        string coupon = "JOURA10";

        // Act
        decimal subtotal = (tripPricePerPerson + hotelUpgradePerPerson) * numberOfGuests; // (2450 + 500) * 2 = 5900
        decimal discount = ApplyCoupon(coupon, subtotal); // 5900 * 10% = 590
        decimal finalTotal = subtotal - discount; // 5310

        // Assert
        subtotal.Should().Be(5900m);
        discount.Should().Be(590m);
        finalTotal.Should().Be(5310m);
    }

    [Theory]
    [InlineData("+20 10 25924914", "201025924914")]
    [InlineData("010 2592 4914", "01025924914")]
    [InlineData("+201025924914", "201025924914")]
    public void CleanPhoneNumber_ShouldRemoveNonDigits(string input, string expectedDigits)
    {
        // Act
        var digitsOnly = System.Text.RegularExpressions.Regex.Replace(input, @"[^\d]", "");

        // Assert
        digitsOnly.Should().Be(expectedDigits);
    }

    // Helper method simulating coupon logic in Joura Travel
    private static decimal ApplyCoupon(string code, decimal subtotal)
    {
        var clean = code?.Trim().ToUpperInvariant() ?? "";
        if (clean == "JOURA10" || clean == "INTRIP10")
        {
            return Math.Round(subtotal * 0.10m);
        }
        if (clean == "WELCOME" || clean == "WELCOME2026")
        {
            return 200m;
        }
        return 0m;
    }
}
