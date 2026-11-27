using System;
using System.Linq;

public class Invoice // «1»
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
}

public class InvoiceRepository // «2»
{ // «2»
    public void Save(Invoice invoice) // «2»
    { // «2»
        Console.WriteLine($"Saved invoice ({invoice.CalculateTotal()}) to database"); // «2»
    } // «2»
} // «2»

public class EmailService // «3»
{ // «3»
    public void SendInvoice(Invoice invoice) // «3»
    { // «3»
        Console.WriteLine($"Email sent to {invoice.CustomerEmail}"); // «3»
    } // «3»
} // «3»

public class Program
{
    public static void Main()
    {
        var invoice = new Invoice("sara@example.com", new[] { 120, 120, 60 });
        Console.WriteLine($"Total: {invoice.CalculateTotal()}");
        new InvoiceRepository().Save(invoice); // «4»
        new EmailService().SendInvoice(invoice); // «4»
    }
}
