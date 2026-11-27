// No big base class: each object only has the methods it really supports // «1»
class BasicPrinter { // «1»
  print(document) { // «1»
    console.log(`Printing ${document}`); // «1»
  } // «1»
} // «1»

class MultiFunctionPrinter { // «2»
  print(document) { console.log(`Printing ${document}`); } // «2»
  scan(document) { console.log(`Scanning ${document}`); } // «2»
  fax(document) { console.log(`Faxing ${document}`); } // «2»
} // «2»

// Each function asks only for the capability it needs // «3»
function printAll(printers, document) { // «3»
  printers.forEach((printer) => printer.print(document)); // «3»
} // «3»

function scanWith(scanner, document) { // «3»
  scanner.scan(document); // «3»
} // «3»

const basic = new BasicPrinter();
const office = new MultiFunctionPrinter();

printAll([basic, office], "report.pdf"); // «4»
scanWith(office, "contract.pdf"); // «4»
