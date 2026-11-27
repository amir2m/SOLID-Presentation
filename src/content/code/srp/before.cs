using System;
using System.Linq;

public class Invoice
{
    public string CustomerEmail { get; }
    public int[] Amounts { get; }

    public Invoice(string customerEmail, int[] amounts)
    {
        CustomerEmail = customerEmail;
        Amounts = amounts;
    }

    public int CalculateTotal() // «1»
    { // «1»
        return Amounts.Sum(); // «1»
    } // «1»

    public void SaveToDatabase() // «2»
    { // «2»
        Console.WriteLine($"Saved invoice ({CalculateTotal()}) to database"); // «2»
    } // «2»

    public void SendEmail() // «3»
    { // «3»
        Console.WriteLine($"Email sent to {CustomerEmail}"); // «3»
    } // «3»
}

public class Program
{
    public static void Main()
    {
        var invoice = new Invoice("sara@example.com", new[] { 120, 120, 60 });
        Console.WriteLine($"Total: {invoice.CalculateTotal()}");
        invoice.SaveToDatabase(); // «4»
        invoice.SendEmail(); // «4»
    }
}
