class Bird:
    def __init__(self, name):
        self.name = name

    def eat(self):
        print(f"{self.name} is eating")

    def fly(self):  # «1»
        print(f"{self.name} is flying")  # «1»


class Sparrow(Bird):
    pass


class Penguin(Bird):  # «2»
    def fly(self):  # «2»
        raise RuntimeError("Penguins can't fly!")  # «2»


def let_birds_fly(birds):  # «3»
    for bird in birds:  # «3»
        bird.fly()  # trusts that every Bird can fly  # «3»


let_birds_fly([Sparrow("Sparrow"), Penguin("Penguin")])  # «4»
