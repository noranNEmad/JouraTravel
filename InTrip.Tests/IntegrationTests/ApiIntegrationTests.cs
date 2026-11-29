using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using FluentAssertions;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace InTrip.Tests.IntegrationTests;

public class ApiIntegrationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public ApiIntegrationTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task GetTrips_ReturnsSuccessStatusCode_AndListOfTrips()
    {
        // Act
        var response = await _client.GetAsync("/api/trips");

        // Assert
        response.StatusCode.Should().Be(HttpStatusCode.OK);
        response.Content.Headers.ContentType?.MediaType.Should().Be("application/json");

        var content = await response.Content.ReadAsStringAsync();
        content.Should().NotBeNullOrWhiteSpace();
        content.Should().Contain("title");
    }

    [Fact]
    public async Task GetCategories_ReturnsSuccessStatusCode_AndSeededCategories()
    {
        // Act
        var response = await _client.GetAsync("/api/categories");

        // Assert
        response.StatusCode.Should().Be(HttpStatusCode.OK);
        var content = await response.Content.ReadAsStringAsync();
        content.Should().NotBeNullOrWhiteSpace();
    }

    [Fact]
    public async Task GetDestinations_ReturnsSuccessStatusCode()
    {
        // Act
        var response = await _client.GetAsync("/api/destinations");

        // Assert
        response.StatusCode.Should().Be(HttpStatusCode.OK);
    }

    [Fact]
    public async Task Login_WithAdminCredentials_ReturnsJwtTokenAndAdminRole()
    {
        // Arrange
        var loginPayload = new
        {
            email = "admin@jouratravel.com",
            password = "AdminPassword123!"
        };

        // Act
        var response = await _client.PostAsJsonAsync("/api/auth/login", loginPayload);

        // Assert
        response.StatusCode.Should().Be(HttpStatusCode.OK);
        
        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        json.GetProperty("email").GetString().Should().Be("admin@jouratravel.com");
        json.GetProperty("role").GetString().Should().Be("Admin");
        json.GetProperty("token").GetString().Should().NotBeNullOrWhiteSpace();
    }

    [Fact]
    public async Task Register_WithNewUser_ReturnsCreatedToken()
    {
        // Arrange
        var uniqueEmail = $"testuser_{Guid.NewGuid():N}@jouratravel.com";
        var registerPayload = new
        {
            fullName = "نورهان عماد",
            email = uniqueEmail,
            password = "TestPassword123!",
            phoneNumber = "01025924914"
        };

        // Act
        var response = await _client.PostAsJsonAsync("/api/auth/register", registerPayload);

        // Assert
        response.StatusCode.Should().Be(HttpStatusCode.OK);

        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        json.GetProperty("email").GetString().Should().Be(uniqueEmail);
        json.GetProperty("token").GetString().Should().NotBeNullOrWhiteSpace();
    }
}
