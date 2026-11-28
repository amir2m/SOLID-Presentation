# Any object with a send(message) method can be a notifier (duck typing)  # «1»
class EmailNotification:  # «1»
    def send(self, message):  # «1»
        print(f"Email: {message}")  # «1»


class SmsNotification:  # «1»
    def send(self, message):  # «1»
        print(f"SMS: {message}")  # «1»


class OrderService:
    def __init__(self, notifier):  # «2»
        self.notifier = notifier  # received from outside (constructor injection)  # «2»

    def place_order(self, order_id):
        print(f"Order {order_id} placed")
        self.notifier.send(f"Your order {order_id} is confirmed")  # «3»


email_orders = OrderService(EmailNotification())  # «4»
email_orders.place_order(1001)

sms_orders = OrderService(SmsNotification())  # «4»
sms_orders.place_order(1002)
