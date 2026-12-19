type Product = {
    productName: string,
    productPrice: number,
    qty: number
};

let pro: Product[] = [
    { productName: "Pen", productPrice: 20, qty: 3},
    { productName: "Bag", productPrice: 299, qty: 2},
    { productName: "Ipad", productPrice: 22100, qty: 1},
    { productName: "headphone", productPrice: 3000, qty: 1}
];

function calPrice(price: number, qty: number) {
    let totalPrice: number = 0;
    totalPrice = price * qty;

    return totalPrice
}

function showData(name: string, total: number, qty: number) {
    
    console.log(`ชื่อสินค้า: ${name} | ราคารวมทั้งหมด: ${total} | จำนวนสินค้า: ${qty} ชิ้น`);
}

// ถ้าราคาสินค้าเกิน 10,000 บาท ให้คิดส่วนลด 4,000 บาท แต่ถ้าไม่ถึง ให้คิดส่วนลด 10
// ถ้าราคาอยู่ในช่วง 1,000 - 10,000 บาท ให้คิดส่วนลดเพิ่ม 2000 บาท

for (let x of pro) {
    let amount = calPrice(x.productPrice, x.qty);
    let discount = 4000;
    let discount2 = 2000;

    if (amount > 10000) {
        amount = amount - discount;
    } else if (amount > 1000 && amount <= 10000) {
        amount = amount - discount2
    } else {
        amount = amount - 10;
    }

    showData(x.productName,amount,x.qty);
}