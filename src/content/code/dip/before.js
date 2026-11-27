class EmailService { // «2»
  send(message) { // «2»
    console.log(`Email: ${message}`); // «2»
  } // «2»
} // «2»

class OrderService {
  constructor() { // «1»
    this.emailService = new EmailService(); // creates its own dependency // «1»
  } // «1»

  placeOrder(orderId) {
    console.log(`Order ${orderId} placed`);
    this.emailService.send(`Your order ${orderId} is confirmed`); // «3»
  }
}

const orders = new OrderService();
orders.placeOrder(1001);
// Want SMS instead? You have to edit OrderService itself. // «3»
