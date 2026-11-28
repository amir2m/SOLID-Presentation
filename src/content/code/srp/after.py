class Invoice:  # «1»
    def __init__(self, customer_email, amounts):
        self.customer_email = customer_email
        self.amounts = amounts

    def calculate_total(self):  # «1»
        return sum(self.amounts)  # «1»


class InvoiceRepository:  # «2»
    def save(self, invoice):  # «2»
        print(f"Saved invoice ({invoice.calculate_total()}) to database")  # «2»


class EmailService:  # «3»
    def send_invoice(self, invoice):  # «3»
        print(f"Email sent to {invoice.customer_email}")  # «3»


invoice = Invoice("sara@example.com", [120, 120, 60])
print(f"Total: {invoice.calculate_total()}")
InvoiceRepository().save(invoice)  # «4»
EmailService().send_invoice(invoice)  # «4»
