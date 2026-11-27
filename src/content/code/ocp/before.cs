using System;

public class PriceCalculator
{
    public int CalculateDiscount(string customerType, int price) // «1»
    {
        if (customerType == "normal") // «1»
        { // «1»
            return 0; // «1»
        } // «1»
        else if (customerType == "vip") // «1»
        { // «1»
            return price * 10 / 100; // 10% // «1»
        } // «1»
        else if (customerType == "gold") // «1»
        { // «1»
            return price * 20 / 100; // 20% // «1»
        } // «1»
        else if (customerType == "premium") // added later: edited this method again // «2»
        { // «2»
            return price * 30 / 100; // 30% // «2»
        } // «2»
        throw new ArgumentException($"Unknown customer type: {customerType}"); // «3»
    }

    public int GetFinalPrice(string customerType, int price)
    {
        return price - CalculateDiscount(customerType, price);
    }
}

public class Program
{
    public static void Main()
    {
        var calculator = new PriceCalculator();
        Console.WriteLine(calculator.GetFinalPrice("normal", 1000));
        Console.WriteLine(calculator.GetFinalPrice("vip", 1000));
        Console.WriteLine(calculator.GetFinalPrice("gold", 1000));
        Console.WriteLine(calculator.GetFinalPrice("premium", 1000));
    }
}
