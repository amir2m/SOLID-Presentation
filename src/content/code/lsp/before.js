class Bird {
  constructor(name) {
    this.name = name;
  }

  eat() {
    console.log(`${this.name} is eating`);
  }

  fly() { // «1»
    console.log(`${this.name} is flying`); // «1»
  } // «1»
}

class Sparrow extends Bird {}

class Penguin extends Bird { // «2»
  fly() { // «2»
    throw new Error("Penguins can't fly!"); // «2»
  } // «2»
} // «2»

function letBirdsFly(birds) { // «3»
  for (const bird of birds) { // «3»
    bird.fly(); // trusts that every Bird can fly // «3»
  } // «3»
} // «3»

letBirdsFly([new Sparrow("Sparrow"), new Penguin("Penguin")]); // «4»
