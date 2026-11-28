class Invoice:
    def __init__(self, customer_email, amounts):
        self.customer_email = customer_email
        self.amounts = amounts

    def calculate_total(self):  # «1»
        return sum(self.amounts)  # «1»

    def save_to_database(self):  # «2»
        print(f"Saved invoice ({self.calculate_total()}) to database")  # «2»

    def send_email(self):  # «3»
        print(f"Email sent to {self.customer_email}")  # «3»


invoice = Invoice("sara@example.com", [120, 120, 60])
print(f"Total: {invoice.calculate_total()}")
invoice.save_to_database()  # «4»
invoice.send_email()  # «4»
