class Bird { // «1»
  constructor(name) {
    this.name = name;
  }

  eat() { // «1»
    console.log(`${this.name} is eating`); // «1»
  } // «1»
}

class Sparrow extends Bird { // «2»
  fly() { // «2»
    console.log(`${this.name} is flying`); // «2»
  } // «2»
} // «2»

class Penguin extends Bird {
  swim() {
    console.log(`${this.name} is swimming`);
  }
}

function letBirdsFly(flyers) {
  for (const flyer of flyers) {
    flyer.fly();
  }
}

const sparrow = new Sparrow("Sparrow");
const penguin = new Penguin("Penguin");
const birds = [sparrow, penguin];

birds.forEach((bird) => bird.eat()); // every Bird keeps its promise // «4»

// Duck typing: anything with a fly() method can be treated as a flyer // «3»
const flyers = birds.filter((bird) => typeof bird.fly === "function"); // «3»
letBirdsFly(flyers); // «3»
penguin.swim();
