class Invoice { // «1»
  constructor(customerEmail, amounts) {
    this.customerEmail = customerEmail;
    this.amounts = amounts;
  }

  calculateTotal() { // «1»
    return this.amounts.reduce((sum, amount) => sum + amount, 0); // «1»
  } // «1»
}

class InvoiceRepository { // «2»
  save(invoice) { // «2»
    console.log(`Saved invoice (${invoice.calculateTotal()}) to database`); // «2»
  } // «2»
}

class EmailService { // «3»
  sendInvoice(invoice) { // «3»
    console.log(`Email sent to ${invoice.customerEmail}`); // «3»
  } // «3»
}

const invoice = new Invoice("sara@example.com", [120, 120, 60]);
console.log(`Total: ${invoice.calculateTotal()}`);
new InvoiceRepository().save(invoice); // «4»
new EmailService().sendInvoice(invoice); // «4»
