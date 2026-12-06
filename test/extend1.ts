// 1. สร้าง interface Product
interface Product {
    readonly sku:string;
    title:string;
    price:number;
};

// 2. สร้าง interface DigitalProduct extends Product
interface DigitalProduct extends Product {
    fileSizeMb:number;
    downloadLink:string;
};

// 3. สร้างตัวแปร ebookItem
const ebookItem: DigitalProduct = {
    sku:"B-001",
    title:"LoveKenMakMak",
    price:199,
    fileSizeMb:100,
    downloadLink:"TT"
};

console.log(ebookItem)
