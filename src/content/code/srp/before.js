class Invoice {
  constructor(customerEmail, amounts) {
    this.customerEmail = customerEmail;
    this.amounts = amounts;
  }

  calculateTotal() { // «1»
    return this.amounts.reduce((sum, amount) => sum + amount, 0); // «1»
  } // «1»

  saveToDatabase() { // «2»
    console.log(`Saved invoice (${this.calculateTotal()}) to database`); // «2»
  } // «2»

  sendEmail() { // «3»
    console.log(`Email sent to ${this.customerEmail}`); // «3»
  } // «3»
}

const invoice = new Invoice("sara@example.com", [120, 120, 60]);
console.log(`Total: ${invoice.calculateTotal()}`);
invoice.saveToDatabase(); // «4»
invoice.sendEmail(); // «4»
