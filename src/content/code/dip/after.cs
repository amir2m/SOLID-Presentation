using System;

public interface INotificationService // «1»
{ // «1»
    void Send(string message); // «1»
} // «1»

public class EmailNotification : INotificationService // «1»
{
    public void Send(string message)
    {
        Console.WriteLine($"Email: {message}");
    }
}

public class SmsNotification : INotificationService // «1»
{
    public void Send(string message)
    {
        Console.WriteLine($"SMS: {message}");
    }
}

public class OrderService
{
    private readonly INotificationService _notifier; // «2»

    public OrderService(INotificationService notifier) // «2»
    { // «2»
        _notifier = notifier; // received from outside (constructor injection) // «2»
    } // «2»

    public void PlaceOrder(int orderId)
    {
        Console.WriteLine($"Order {orderId} placed");
        _notifier.Send($"Your order {orderId} is confirmed"); // «3»
    }
}

public class Program
{
    public static void Main()
    {
        var emailOrders = new OrderService(new EmailNotification()); // «4»
        emailOrders.PlaceOrder(1001);

        var smsOrders = new OrderService(new SmsNotification()); // «4»
        smsOrders.PlaceOrder(1002);
    }
}
