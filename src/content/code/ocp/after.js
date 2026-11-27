// Each discount is its own small class with a calculate(price) method // «1»
class NormalDiscount { // «1»
  calculate(price) { // «1»
    return 0;
  }
}

class VipDiscount { // «1»
  calculate(price) { // «1»
    return price * 10 / 100; // 10%
  }
}

class GoldDiscount { // «1»
  calculate(price) { // «1»
    return price * 20 / 100; // 20%
  }
}

// Added later as a NEW class. Nothing else was edited. // «3»
class PremiumDiscount { // «3»
  calculate(price) { // «3»
    return price * 30 / 100; // 30% // «3»
  } // «3»
} // «3»

class PriceCalculator { // «2»
  getFinalPrice(price, discount) { // «2»
    return price - discount.calculate(price); // «2»
  } // «2»
} // «2»

const calculator = new PriceCalculator();
console.log(calculator.getFinalPrice(1000, new NormalDiscount())); // «4»
console.log(calculator.getFinalPrice(1000, new VipDiscount())); // «4»
console.log(calculator.getFinalPrice(1000, new GoldDiscount())); // «4»
console.log(calculator.getFinalPrice(1000, new PremiumDiscount())); // «4»
