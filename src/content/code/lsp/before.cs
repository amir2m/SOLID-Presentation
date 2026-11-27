using System;
using System.Collections.Generic;

public class Bird
{
    public string Name { get; }

    public Bird(string name)
    {
        Name = name;
    }

    public void Eat()
    {
        Console.WriteLine($"{Name} is eating");
    }

    public virtual void Fly() // «1»
    { // «1»
        Console.WriteLine($"{Name} is flying"); // «1»
    } // «1»
}

public class Sparrow : Bird
{
    public Sparrow(string name) : base(name) { }
}

public class Penguin : Bird // «2»
{ // «2»
    public Penguin(string name) : base(name) { } // «2»

    public override void Fly() // «2»
    { // «2»
        throw new InvalidOperationException("Penguins can't fly!"); // «2»
    } // «2»
} // «2»

public class Program
{
    static void LetBirdsFly(List<Bird> birds) // «3»
    { // «3»
        foreach (var bird in birds) // «3»
        { // «3»
            bird.Fly(); // trusts that every Bird can fly // «3»
        } // «3»
    } // «3»

    public static void Main()
    {
        LetBirdsFly(new List<Bird> { new Sparrow("Sparrow"), new Penguin("Penguin") }); // «4»
    }
}
