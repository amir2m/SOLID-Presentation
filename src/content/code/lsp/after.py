class Bird:  # «1»
    def __init__(self, name):
        self.name = name

    def eat(self):  # «1»
        print(f"{self.name} is eating")  # «1»


class Sparrow(Bird):  # «2»
    def fly(self):  # «2»
        print(f"{self.name} is flying")  # «2»


class Penguin(Bird):
    def swim(self):
        print(f"{self.name} is swimming")


def let_birds_fly(flyers):
    for flyer in flyers:
        flyer.fly()


sparrow = Sparrow("Sparrow")
penguin = Penguin("Penguin")
birds = [sparrow, penguin]

for bird in birds:  # «4»
    bird.eat()  # every Bird keeps its promise  # «4»

# Duck typing: anything with a fly() method can be treated as a flyer  # «3»
flyers = [bird for bird in birds if callable(getattr(bird, "fly", None))]  # «3»
let_birds_fly(flyers)  # «3»
penguin.swim()
