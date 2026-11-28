class EmailService:  # «2»
    def send(self, message):  # «2»
        print(f"Email: {message}")  # «2»


class OrderService:
    def __init__(self):  # «1»
        self.email_service = EmailService()  # creates its own dependency  # «1»

    def place_order(self, order_id):
        print(f"Order {order_id} placed")
        self.email_service.send(f"Your order {order_id} is confirmed")  # «3»


orders = OrderService()
orders.place_order(1001)
# Want SMS instead? You have to edit OrderService itself.  # «3»
