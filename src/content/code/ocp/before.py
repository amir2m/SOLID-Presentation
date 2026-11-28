class PriceCalculator:
    def calculate_discount(self, customer_type, price):  # «1»
        if customer_type == "normal":  # «1»
            return 0  # «1»
        elif customer_type == "vip":  # «1»
            return price * 10 // 100  # 10%  # «1»
        elif customer_type == "gold":  # «1»
            return price * 20 // 100  # 20%  # «1»
        elif customer_type == "premium":  # added later: edited this method again  # «2»
            return price * 30 // 100  # 30%  # «2»
        raise ValueError(f"Unknown customer type: {customer_type}")  # «3»

    def get_final_price(self, customer_type, price):
        return price - self.calculate_discount(customer_type, price)


calculator = PriceCalculator()
print(calculator.get_final_price("normal", 1000))
print(calculator.get_final_price("vip", 1000))
print(calculator.get_final_price("gold", 1000))
print(calculator.get_final_price("premium", 1000))
