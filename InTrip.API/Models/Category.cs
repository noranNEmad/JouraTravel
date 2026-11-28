using System.Text.Json.Serialization;

namespace InTrip.API.Models;

public class Category
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;

    [JsonIgnore]
    public List<Trip> Trips { get; set; } = new();
}
