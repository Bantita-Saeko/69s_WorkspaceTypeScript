let productName:string= "คีย์บอร์ดไร้สาย";
let price:number= 1290;
let inStock:boolean= true;

let colors:string[] = ["แดง", "เขียว", "น้ำเงิน"];
let scores:number[] = [80, 95, 72];

let userAge: number = 25;
let userName: string = "Nok";

userName = "Nokky";
userAge = 26;

interface Car {
  brand:string;
  year:number;
  isElectric:boolean;
}

const car: Car = {
  brand: "Toyota",
  year: 2024,
  isElectric: false
};

interface Movie{
  title: string,
  releaseYear:number,
  rating:number
}

const movie: Movie = {
  title: "Inception",
  releaseYear: 2010,
  rating: 8.8
};

interface Movie {
  title: string;
  releaseYear: number;
  rating: number;
}

// ใช้ Movie[] เพื่อเก็บข้อมูลหนังหลายเรื่องใน Array
const movieList: Movie[] = [
  { title: "Inception", releaseYear: 2010, rating: 8.8 },
  { title: "Interstellar", releaseYear: 2014, rating: 8.7 }
];

// 1. สร้าง type DrinkSize ตรงนี้ครับ
type DrinkSize = "S" | "M" | "L"

// 2. สร้าง interface DrinkOrder ตรงนี้ครับ
interface DrinkOrder {
    menuName:string;
    size:DrinkSize;
    price:number
};

// 3. สร้างตัวแปร myDrink ตรงนี้ครับ
const myDrink: DrinkOrder = {
    menuName: "Smoothie",
    size: "M",
    price: 199
};

console.log(myDrink)

// 1. สร้าง type TaskStatus ตรงนี้ครับ
type TaskStatus = "todo" | "done";

// 2. สร้าง interface Task ตรงนี้ครับ
interface Task {
    id:number | string;
    title:string,
    status:TaskStatus
};

// 3. สร้างตัวแปร firstTask ตรงนี้ครับ
const firstTask: Task = {
    id: 1,
    title:"Work",
    status: "todo"
};

// 1. สร้าง type Grade ตรงนี้ครับ
type Grade = "A" | "B" | "C" | "F";

// 2. สร้าง interface Student ตรงนี้ครับ
interface Student {
    studentID: string;
    Fullname: string;
    grade: Grade;
};

// 3. สร้างตัวแปร classroom: Student[] ตรงนี้ครับ
const classroom:Student[] = [
    { studentID: "1", Fullname: "Jib", grade: "A"},
    { studentID: "2", Fullname: "Jub", grade: "C"},
    { studentID: "3", Fullname: "Job", grade: "B"},
];

// 1. สร้าง interface Product ตรงนี้ครับ
interface Product {
    readonly sku: string;
    name: string;
    price: number;
    discount?: number;
}

// 2. สร้าง item1 (มี discountPrice)
const item1:Product = {
    sku: "P-001",
    name: "Chili",
    price: 19,
    discount: 5
};
  
// 3. สร้าง item2 (ไม่มี discountPrice)
const item2:Product = {
    sku: "P-002",
    name: "Tofu",
    price: 30
};

// 1. สร้าง type ElementType
type ElementType = "Fire" | "Water" | "Wind";
// 2. สร้าง interface GameCharacter
interface GameCharacter {
    readonly id: number;
    name: string;
    element: ElementType;
    guildName?: string;
}
// 3. สร้าง hero1 (มีชื่อกิลด์)
const hero1:GameCharacter = {
    id: 1,
    name: "James",
    element: "Fire",
    guildName: "Cortis",
}
// 4. สร้าง hero2 (ไม่มีชื่อกิลด์)
const hero2:GameCharacter = {
    id: 2,
    name: "Yuna",
    element: "Wind"
}

interface Book{
    readonly isbn:string;
    title:string;
    price:number;
    note?:string;
};

const bookShelf: Book[] = [
    {isbn: "B-001", title: "Cover1", price: 299, note: "lucky draw"},
    {isbn: "B-002", title: "Cover2", price: 199}

];

console.log(bookShelf)

// 1. สร้าง interface Customer ตรงนี้ครับ
interface Customer{
    name: string;
    phone: string;
};

// 2. สร้าง interface Order ตรงนี้ครับ
interface Order{
    readonly orderId:string;
    itemName:string;
    customer:Customer;
    deliveryNote?:string;
}

// 3. สร้างตัวแปร myOrder ตรงนี้ครับ
const myOrder:Order = {
    orderId: "P-001",
    itemName: "Helmet",
    customer: {
        name: "Jub",
        phone: "012-345-678"
    },
    deliveryNote: "Please pay me first TT"
}

console.log(myOrder)

// 1. สร้าง interface CartItem ตรงนี้ครับ
interface CartItem {
    productItem: string;
    price: number;
    quantity: number
}

// 2. สร้าง interface ShoppingCart ตรงนี้ครับ
interface ShoppingCart {
    readonly cartID: string;
    ownerName: string;
    items: CartItem[];
    couponCode?:string
}

// 3. สร้างตัวแปร myCart ตรงนี้ครับ
const myCart: ShoppingCart = {
    cartID: "C-01",
    ownerName: "Jub",
    items: [
        {productItem: "Rice", price: 299, quantity: 2 },
        {productItem: "Chopstick", price: 100, quantity: 1 }
    ],
    couponCode: "GBCOD"
}

console.log(myCart)

type ExamResult = [string, number, boolean];
const subject1: ExamResult = ["Thai",90,true];
const subject2: ExamResult = ["English", 49, false];
console.log(subject1,subject2)

// 1. สร้าง type MapPoint
type MapPoint = [number,number];

// 2. สร้างตัวแปร bangkokPoint และ taichungPoint
const bangkokPoint: MapPoint = [23.000, 30.900];
const taichungPoint: MapPoint = [103.000, 50.900];
console.log(bangkokPoint,taichungPoint)

// 1. สร้าง type ApiResponse
type ApiResponse = [number,string,boolean];

// 2. สร้างตัวแปร successRes และ errorRes
const successRes: ApiResponse = [201, "Success", true]
const errorRes: ApiResponse = [404, "Page not found", false]
console.log(successRes,errorRes)

// 1. สร้าง type MenuItem
type MenuItem = [string,number];

// 2. สร้างตัวแปร foodMenu: MenuItem[]
const foodMenu: MenuItem[] = [
    ["ข้าวผัด", 199],
    ["ต้มยำกุ้ง", 299],
    ["กุ้งทอด", 399]
];
console.log(foodMenu)

// [{}] <---- Array of object -----> Key:Value      ---> { name: "A", price: 10 } (มีชื่อช่อง)
// [][] <---- Array of tuple  -----> Value1, Value2 ---> ["A", 10] (ไม่มีชื่อช่อง เรียงตามตำแหน่ง)

// --- ส่วนที่ 1: Array of Object [ {} ] ---
// 1. สร้าง interface ContactObject
interface ContactObject {
    name: string,
    phone: string
}

// 2. สร้างตัวแปร contactsA
const contactA: ContactObject[] = [
    {name:"Mae", phone:"012-345-6789"},
    {name:"Sister", phone:"012-345-6789"}
]
// --- ส่วนที่ 2: Array of Tuple [ [] ] ---
// 3. สร้าง type ContactTuple
type ContactTuple = [string,string]

// 4. สร้างตัวแปร contactsB
const contactB: ContactTuple[] = [
    ["Mae", "012-345-6789"],
    ["Sister", "012-345-6789"]
]
console.log(contactA,contactB)