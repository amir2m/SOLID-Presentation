using System;
using System.Collections.Generic;
using System.Linq;

public interface IFlyable // «3»
{ // «3»
    void Fly(); // «3»
} // «3»

public class Bird // «1»
{
    public string Name { get; }

    public Bird(string name)
    {
        Name = name;
    }

    public void Eat() // «1»
    { // «1»
        Console.WriteLine($"{Name} is eating"); // «1»
    } // «1»
}

public class Sparrow : Bird, IFlyable // «2»
{ // «2»
    public Sparrow(string name) : base(name) { } // «2»

    public void Fly() // «2»
    { // «2»
        Console.WriteLine($"{Name} is flying"); // «2»
    } // «2»
} // «2»

public class Penguin : Bird
{
    public Penguin(string name) : base(name) { }

    public void Swim()
    {
        Console.WriteLine($"{Name} is swimming");
    }
}

public class Program
{
    static void LetBirdsFly(IEnumerable<IFlyable> flyers)
    {
        foreach (var flyer in flyers)
        {
            flyer.Fly();
        }
    }

    public static void Main()
    {
        var sparrow = new Sparrow("Sparrow");
        var penguin = new Penguin("Penguin");
        var birds = new List<Bird> { sparrow, penguin };

        foreach (var bird in birds) // «4»
        { // «4»
            bird.Eat(); // every Bird keeps its promise // «4»
        } // «4»

        LetBirdsFly(birds.OfType<IFlyable>()); // only real flyers // «3»
        // LetBirdsFly(new List<IFlyable> { penguin }); // compile error // «3»
        penguin.Swim();
    }
}
