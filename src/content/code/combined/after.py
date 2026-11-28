# S: Order only knows its amounts and its total  # «1»
class Order:  # «1»
    def __init__(self, order_id, amounts):
        self.id = order_id
        self.amounts = amounts

    def get_total(self):  # «1»
        return sum(self.amounts)  # «1»


# O + L: new payment methods are new classes, and every one keeps  # «2,3»
# the same promise: pay(amount) returns a receipt and never raises "not supported"  # «2,3»
class CardPayment:  # «2,3»
    def pay(self, amount):  # «3»
        return f"Paid {amount} by card"  # «3»


class WalletPayment:  # «2,3»
    def pay(self, amount):  # «3»
        return f"Paid {amount} from wallet"  # «3»


# I: a notifier only needs send(message), nothing else  # «4»
class SmsNotifier:  # «4»
    def send(self, message):  # «4»
        print(f"SMS: {message}")  # «4»


# D: CheckoutService receives its dependencies from outside  # «5»
class CheckoutService:
    def __init__(self, payment, notifier):  # «5»
        self.payment = payment  # «5»
        self.notifier = notifier  # «5»

    def checkout(self, order):
        receipt = self.payment.pay(order.get_total())
        self.notifier.send(f"Order {order.id}: {receipt}")


order = Order(42, [250, 250, 100])

CheckoutService(CardPayment(), SmsNotifier()).checkout(order)
CheckoutService(WalletPayment(), SmsNotifier()).checkout(order)  # «2»
