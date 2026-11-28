using InTrip.API.Models;

namespace InTrip.API.Services;

public interface INotificationService
{
    Task SendBookingNotificationAsync(Booking booking, Trip? trip);
}
