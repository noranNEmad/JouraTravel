namespace InTrip.API.DTOs;

public class StatsDto
{
    public int TotalTrips { get; set; }
    public int TotalBookings { get; set; }
    public int PendingBookings { get; set; }
    public int ConfirmedBookings { get; set; }
    public decimal TotalRevenue { get; set; }
    public int TotalUsers { get; set; }
}
