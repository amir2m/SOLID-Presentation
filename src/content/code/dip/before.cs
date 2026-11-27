using System;

public class EmailService // «2»
{ // «2»
    public void Send(string message) // «2»
    { // «2»
        Console.WriteLine($"Email: {message}"); // «2»
    } // «2»
} // «2»

public class OrderService
{
    private readonly EmailService _emailService;

    public OrderService() // «1»
    { // «1»
        _emailService = new EmailService(); // creates its own dependency // «1»
    } // «1»

    public void PlaceOrder(int orderId)
    {
        Console.WriteLine($"Order {orderId} placed");
        _emailService.Send($"Your order {orderId} is confirmed"); // «3»
    }
}

public class Program
{
    public static void Main()
    {
        var orders = new OrderService();
        orders.PlaceOrder(1001);
        // Want SMS instead? You have to edit OrderService itself. // «3»
    }
}
