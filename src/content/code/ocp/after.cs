using System;

// The contract every discount follows // «1»
public interface IDiscountStrategy // «1»
{ // «1»
    int Calculate(int price); // «1»
} // «1»

public class NormalDiscount : IDiscountStrategy
{
    public int Calculate(int price) => 0;
}

public class VipDiscount : IDiscountStrategy
{
    public int Calculate(int price) => price * 10 / 100; // 10%
}

public class GoldDiscount : IDiscountStrategy
{
    public int Calculate(int price) => price * 20 / 100; // 20%
}

// Added later as a NEW class. Nothing else was edited. // «3»
public class PremiumDiscount : IDiscountStrategy // «3»
{ // «3»
    public int Calculate(int price) => price * 30 / 100; // 30% // «3»
} // «3»

public class PriceCalculator // «2»
{ // «2»
    public int GetFinalPrice(int price, IDiscountStrategy discount) // «2»
    { // «2»
        return price - discount.Calculate(price); // «2»
    } // «2»
} // «2»

public class Program
{
    public static void Main()
    {
        var calculator = new PriceCalculator();
        Console.WriteLine(calculator.GetFinalPrice(1000, new NormalDiscount())); // «4»
        Console.WriteLine(calculator.GetFinalPrice(1000, new VipDiscount())); // «4»
        Console.WriteLine(calculator.GetFinalPrice(1000, new GoldDiscount())); // «4»
        Console.WriteLine(calculator.GetFinalPrice(1000, new PremiumDiscount())); // «4»
    }
}
