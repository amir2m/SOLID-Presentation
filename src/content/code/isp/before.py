# Python has no "interface" keyword.  # «1»
# Here a base class plays the role of one big contract.  # «1»
class Machine:  # «1»
    def print(self, document):  # «1»
        raise NotImplementedError("Not implemented")  # «1»

    def scan(self, document):  # «1»
        raise NotImplementedError("Not implemented")  # «1»

    def fax(self, document):  # «1»
        raise NotImplementedError("Not implemented")  # «1»


class MultiFunctionPrinter(Machine):
    def print(self, document):
        print(f"Printing {document}")

    def scan(self, document):
        print(f"Scanning {document}")

    def fax(self, document):
        print(f"Faxing {document}")


class BasicPrinter(Machine):  # «2»
    def print(self, document):
        print(f"Printing {document}")

    def scan(self, document):  # «2»
        raise NotImplementedError("BasicPrinter cannot scan")  # «2»

    def fax(self, document):  # «2»
        raise NotImplementedError("BasicPrinter cannot fax")  # «2»


printer = BasicPrinter()
printer.print("report.pdf")
printer.scan("report.pdf")  # looks allowed, crashes at runtime  # «3»
