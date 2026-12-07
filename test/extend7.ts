// 1. สร้าง type (union) Status
type Status = "Pending" | "Packed" | "Shipped";

// 2. สร้าง type (tuple) Volt
type Volt = [number,number];

// 3. สร้าง interface DataReceiver
interface DataReceiver {
    readonly boughtID:string;
    nameofReceiver:string;
    address:string; 
};

// 4. สร้าง interface DataDetails
interface DataDetails {
    statusShipping:Status;
    note?:string;
};

// 5. สร้าง interface DataShipping extends DataReceiver, DataDetails
interface DataShipping extends DataReceiver ,DataDetails {
    volt:Volt;
    netPrice:number;
    isUSB:boolean;
    listogModule:string[];
};

// 6. สร้างตัวแปร kitOrder1
const kitOrder1: DataShipping = {
    boughtID: "B-001",
    nameofReceiver: "Mr.Cha",
    address: "Home",
    statusShipping: "Pending",
    note:"Please video while unpack",
    volt: [20.3,21.3],
    netPrice: 299,
    isUSB: true,
    listogModule: ["DHT22","OLED"]
}

// 7. สร้างตัวแปร kitOrdeList
const kitOrdeList: DataShipping[] = [
    {boughtID: "B-002",
    nameofReceiver: "Mr.Cha",
    address: "Home",
    statusShipping: "Pending",
    volt: [20.3,21.3],
    netPrice: 299,
    isUSB: true,
    listogModule: ["DHT22","OLED"]},
    {boughtID: "B-003",
    nameofReceiver: "Mr.Cha",
    address: "Home",
    statusShipping: "Pending",
    note:"Please video while unpack",
    volt: [20.3,21.3],
    netPrice: 299,
    isUSB: true,
    listogModule: ["DHT22","OLED"]}
]

console.log(kitOrder1,kitOrdeList)