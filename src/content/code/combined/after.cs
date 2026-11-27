using System;
using System.Linq;

// S: Order only knows its amounts and its total // «1»
public class Order // «1»
{
    public int Id { get; }
    public int[] Amounts { get; }

    public Order(int id, int[] amounts)
    {
        Id = id;
        Amounts = amounts;
    }

    public int GetTotal() => Amounts.Sum(); // «1»
}

// I: small, focused contracts // «4»
public interface IPaymentMethod // «4»
{ // «4»
    string Pay(int amount); // «4»
} // «4»

public interface INotifier // «4»
{ // «4»
    void Send(string message); // «4»
} // «4»

// O + L: new payment methods are new classes, and every one keeps // «2,3»
// the same promise: Pay(amount) returns a receipt and never throws "not supported" // «2,3»
public class CardPayment : IPaymentMethod // «2,3»
{
    public string Pay(int amount) => $"Paid {amount} by card"; // «3»
}

public class WalletPayment : IPaymentMethod // «2,3»
{
    public string Pay(int amount) => $"Paid {amount} from wallet"; // «3»
}

public class SmsNotifier : INotifier
{
    public void Send(string message) => Console.WriteLine($"SMS: {message}");
}

// D: CheckoutService depends on contracts it receives through its constructor // «5»
public class CheckoutService
{
    private readonly IPaymentMethod _payment;
    private readonly INotifier _notifier;

    public CheckoutService(IPaymentMethod payment, INotifier notifier) // «5»
    { // «5»
        _payment = payment; // «5»
        _notifier = notifier; // «5»
    } // «5»

    public void Checkout(Order order)
    {
        string receipt = _payment.Pay(order.GetTotal());
        _notifier.Send($"Order {order.Id}: {receipt}");
    }
}

public class Program
{
    public static void Main()
    {
        var order = new Order(42, new[] { 250, 250, 100 });

        new CheckoutService(new CardPayment(), new SmsNotifier()).Checkout(order);
        new CheckoutService(new WalletPayment(), new SmsNotifier()).Checkout(order); // «2»
    }
}
