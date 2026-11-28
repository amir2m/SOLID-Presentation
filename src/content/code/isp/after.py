# No big base class: each object only has the methods it really supports  # «1»
class BasicPrinter:  # «1»
    def print(self, document):  # «1»
        print(f"Printing {document}")  # «1»


class MultiFunctionPrinter:  # «2»
    def print(self, document):  # «2»
        print(f"Printing {document}")  # «2»

    def scan(self, document):  # «2»
        print(f"Scanning {document}")  # «2»

    def fax(self, document):  # «2»
        print(f"Faxing {document}")  # «2»


# Each function asks only for the capability it needs  # «3»
def print_all(printers, document):  # «3»
    for printer in printers:  # «3»
        printer.print(document)  # «3»


def scan_with(scanner, document):  # «3»
    scanner.scan(document)  # «3»


basic = BasicPrinter()
office = MultiFunctionPrinter()

print_all([basic, office], "report.pdf")  # «4»
scan_with(office, "contract.pdf")  # «4»
