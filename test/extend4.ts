// 1. สร้าง type (union) TypeofPay
type TypeofPay = "CreditCard" | "BankTransfer" | "CashOnArrival";

// 2. สร้าง type (tuple) DurationDay
type DurationDay = [string,string];

// 3. interface DataStandardRoom
interface DataStandardRoom {
    readonly bookingID: string;
    username: string;
    durationDay:DurationDay;
    typeofPay:TypeofPay;
    specialMessage?:string;
};

// 4. interface DataSweetRoom
interface DataSweetRoom extends DataStandardRoom {
    netPrice:number;
    breakfast:boolean;
    option:string[]
}

// 5. สร้างตัวแปร vipBooking
const vipBooking: DataSweetRoom = {
    bookingID: "B-001",
    username: "Mr.Chacole",
    durationDay: ["2026-12-20","2026-12-23"],
    typeofPay: "BankTransfer",
    specialMessage: "May I get extra bed please?",
    netPrice: 1999,
    breakfast: true,
    option: ["AirportPickup"]
}

// 6. สร้างตัวแปร vipBookingList
const vipBookingList: DataSweetRoom[] = [
    {   bookingID: "B-002",
    username: "Mr.ChaCha",
    durationDay: ["2026-12-20","2026-12-23"],
    typeofPay: "BankTransfer",
    netPrice: 1999,
    breakfast: false,
    option: ["AirportPickup"]},
    {   bookingID: "B-003",
    username: "Mr.ChaBa",
    durationDay: ["2026-12-20","2026-12-23"],
    typeofPay: "BankTransfer",
    specialMessage: "May I get extra bed please?",
    netPrice: 1999,
    breakfast: true,
    option: ["AirportPickup"]}
]

console.log(vipBooking,vipBookingList)