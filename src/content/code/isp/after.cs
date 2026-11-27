using System;
using System.Collections.Generic;

public interface IPrinter { void Print(string document); } // «1»
public interface IScanner { void Scan(string document); } // «1»
public interface IFax { void Fax(string document); } // «1»

public class BasicPrinter : IPrinter // «1»
{ // «1»
    public void Print(string document) => Console.WriteLine($"Printing {document}"); // «1»
} // «1»

public class MultiFunctionPrinter : IPrinter, IScanner, IFax // «2»
{ // «2»
    public void Print(string document) => Console.WriteLine($"Printing {document}"); // «2»
    public void Scan(string document) => Console.WriteLine($"Scanning {document}"); // «2»
    public void Fax(string document) => Console.WriteLine($"Faxing {document}"); // «2»
} // «2»

public class Program
{
    static void PrintAll(List<IPrinter> printers, string document) // «3»
    { // «3»
        foreach (var printer in printers) // «3»
        { // «3»
            printer.Print(document); // «3»
        } // «3»
    } // «3»

    static void ScanWith(IScanner scanner, string document) // «3»
    { // «3»
        scanner.Scan(document); // «3»
    } // «3»

    public static void Main()
    {
        var basic = new BasicPrinter();
        var office = new MultiFunctionPrinter();

        PrintAll(new List<IPrinter> { basic, office }, "report.pdf"); // «4»
        ScanWith(office, "contract.pdf"); // «4»
        // ScanWith(basic, "contract.pdf"); // compile error: BasicPrinter is not an IScanner // «4»
    }
}
