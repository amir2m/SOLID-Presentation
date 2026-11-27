using System;

public interface IMachine // «1»
{ // «1»
    void Print(string document); // «1»
    void Scan(string document); // «1»
    void Fax(string document); // «1»
} // «1»

public class MultiFunctionPrinter : IMachine
{
    public void Print(string document) => Console.WriteLine($"Printing {document}");
    public void Scan(string document) => Console.WriteLine($"Scanning {document}");
    public void Fax(string document) => Console.WriteLine($"Faxing {document}");
}

public class BasicPrinter : IMachine // «2»
{ // «2»
    public void Print(string document) => Console.WriteLine($"Printing {document}");

    public void Scan(string document) // «2»
    { // «2»
        throw new NotSupportedException("BasicPrinter cannot scan"); // «2»
    } // «2»

    public void Fax(string document) // «2»
    { // «2»
        throw new NotSupportedException("BasicPrinter cannot fax"); // «2»
    } // «2»
} // «2»

public class Program
{
    public static void Main()
    {
        IMachine printer = new BasicPrinter();
        printer.Print("report.pdf");
        printer.Scan("report.pdf"); // compiles fine, crashes at runtime // «3»
    }
}
