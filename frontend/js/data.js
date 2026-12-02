/**
 * Клас «Принтер»
 * Поля: назва, швидкодія друку (стор./хв), ціна (грн)
 */
class Printer {
  constructor(id, name, pagesPerMinute, price, image, updatedAgo) {
    this.id = id;
    this.name = name;
    this.pagesPerMinute = Number(pagesPerMinute);
    this.price = Number(price);
    this.image = image || `img/p${((id - 1) % 8) + 1}.jpg`;
    this.updatedAgo = updatedAgo || "just now";
  }

  get description() {
    return `Швидкість друку: ${this.pagesPerMinute} стор./хв. Ціна: ${this.price.toLocaleString("uk-UA")} грн.`;
  }
}

const DEFAULT_PRINTERS = [
  new Printer(1, "HP LaserJet Pro M404dn", 38, 12500, "img/p1.jpg", "2 mins ago"),
  new Printer(2, "Canon PIXMA G3411", 9, 7200, "img/p2.jpg", "5 mins ago"),
  new Printer(3, "Epson EcoTank L3250", 10, 8900, "img/p3.jpg", "1 min ago"),
  new Printer(4, "Brother HL-L2350DW", 30, 9800, "img/p4.jpg", "8 mins ago"),
  new Printer(5, "Samsung Xpress M2020", 20, 5500, "img/p5.jpg", "3 mins ago"),
  new Printer(6, "Xerox Phaser 3020", 20, 6100, "img/p6.jpg", "12 mins ago"),
  new Printer(7, "Kyocera ECOSYS P2040dn", 40, 15200, "img/p7.jpg", "4 mins ago"),
  new Printer(8, "Lexmark B2236dw", 34, 11000, "img/p8.jpg", "6 mins ago"),
];
