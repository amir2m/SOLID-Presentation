# Each discount is its own small class with a calculate(price) method  # «1»
class NormalDiscount:  # «1»
    def calculate(self, price):  # «1»
        return 0


class VipDiscount:  # «1»
    def calculate(self, price):  # «1»
        return price * 10 // 100  # 10%


class GoldDiscount:  # «1»
    def calculate(self, price):  # «1»
        return price * 20 // 100  # 20%


# Added later as a NEW class. Nothing else was edited.  # «3»
class PremiumDiscount:  # «3»
    def calculate(self, price):  # «3»
        return price * 30 // 100  # 30%  # «3»


class PriceCalculator:  # «2»
    def get_final_price(self, price, discount):  # «2»
        return price - discount.calculate(price)  # «2»


calculator = PriceCalculator()
print(calculator.get_final_price(1000, NormalDiscount()))  # «4»
print(calculator.get_final_price(1000, VipDiscount()))  # «4»
print(calculator.get_final_price(1000, GoldDiscount()))  # «4»
print(calculator.get_final_price(1000, PremiumDiscount()))  # «4»
