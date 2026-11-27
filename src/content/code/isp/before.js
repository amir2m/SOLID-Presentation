// JavaScript has no "interface" keyword. // «1»
// Here a base class plays the role of one big contract. // «1»
class Machine { // «1»
  print(document) { throw new Error("Not implemented"); } // «1»
  scan(document) { throw new Error("Not implemented"); } // «1»
  fax(document) { throw new Error("Not implemented"); } // «1»
} // «1»

class MultiFunctionPrinter extends Machine {
  print(document) { console.log(`Printing ${document}`); }
  scan(document) { console.log(`Scanning ${document}`); }
  fax(document) { console.log(`Faxing ${document}`); }
}

class BasicPrinter extends Machine { // «2»
  print(document) { console.log(`Printing ${document}`); }
  scan(document) { throw new Error("BasicPrinter cannot scan"); } // «2»
  fax(document) { throw new Error("BasicPrinter cannot fax"); } // «2»
} // «2»

const printer = new BasicPrinter();
printer.print("report.pdf");
printer.scan("report.pdf"); // looks allowed, crashes at runtime // «3»
