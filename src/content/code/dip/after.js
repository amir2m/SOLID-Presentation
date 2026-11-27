// Any object with a send(message) method can be a notifier (duck typing) // «1»
class EmailNotification { // «1»
  send(message) { // «1»
    console.log(`Email: ${message}`); // «1»
  } // «1»
} // «1»

class SmsNotification { // «1»
  send(message) { // «1»
    console.log(`SMS: ${message}`); // «1»
  } // «1»
} // «1»

class OrderService {
  constructor(notifier) { // «2»
    this.notifier = notifier; // received from outside (constructor injection) // «2»
  } // «2»

  placeOrder(orderId) {
    console.log(`Order ${orderId} placed`);
    this.notifier.send(`Your order ${orderId} is confirmed`); // «3»
  }
}

const emailOrders = new OrderService(new EmailNotification()); // «4»
emailOrders.placeOrder(1001);

const smsOrders = new OrderService(new SmsNotification()); // «4»
smsOrders.placeOrder(1002);
