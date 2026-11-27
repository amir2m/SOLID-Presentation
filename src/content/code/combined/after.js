// S: Order only knows its amounts and its total // «1»
class Order { // «1»
  constructor(id, amounts) {
    this.id = id;
    this.amounts = amounts;
  }

  getTotal() { // «1»
    return this.amounts.reduce((sum, amount) => sum + amount, 0); // «1»
  } // «1»
}

// O + L: new payment methods are new classes, and every one keeps // «2,3»
// the same promise: pay(amount) returns a receipt and never throws "not supported" // «2,3»
class CardPayment { // «2,3»
  pay(amount) { // «3»
    return `Paid ${amount} by card`; // «3»
  } // «3»
}

class WalletPayment { // «2,3»
  pay(amount) { // «3»
    return `Paid ${amount} from wallet`; // «3»
  } // «3»
}

// I: a notifier only needs send(message), nothing else // «4»
class SmsNotifier { // «4»
  send(message) { // «4»
    console.log(`SMS: ${message}`); // «4»
  } // «4»
}

// D: CheckoutService receives its dependencies from outside // «5»
class CheckoutService {
  constructor(payment, notifier) { // «5»
    this.payment = payment; // «5»
    this.notifier = notifier; // «5»
  } // «5»

  checkout(order) {
    const receipt = this.payment.pay(order.getTotal());
    this.notifier.send(`Order ${order.id}: ${receipt}`);
  }
}

const order = new Order(42, [250, 250, 100]);

new CheckoutService(new CardPayment(), new SmsNotifier()).checkout(order);
new CheckoutService(new WalletPayment(), new SmsNotifier()).checkout(order); // «2»
