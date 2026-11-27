class PriceCalculator {
  calculateDiscount(customerType, price) { // «1»
    if (customerType === "normal") { // «1»
      return 0; // «1»
    } else if (customerType === "vip") { // «1»
      return price * 10 / 100; // 10% // «1»
    } else if (customerType === "gold") { // «1»
      return price * 20 / 100; // 20% // «1»
    } else if (customerType === "premium") { // added later: edited this method again // «2»
      return price * 30 / 100; // 30% // «2»
    } // «2»
    throw new Error(`Unknown customer type: ${customerType}`); // «3»
  }

  getFinalPrice(customerType, price) {
    return price - this.calculateDiscount(customerType, price);
  }
}

const calculator = new PriceCalculator();
console.log(calculator.getFinalPrice("normal", 1000));
console.log(calculator.getFinalPrice("vip", 1000));
console.log(calculator.getFinalPrice("gold", 1000));
console.log(calculator.getFinalPrice("premium", 1000));
