// 1. สร้าง type (union) Status
type Status = "Confirmed" | "InTransit" | "Completed";

// 2. สร้าง type (tuple)Location
type Location = [number,number];

// 3. สร้าง interface StandardBookingCar
interface StandardBookingCar {
    readonly bookingID:string;
    username:string;
    status:Status;
    locationStart:Location;
    note?:string;
};

// 4. สร้าง interface LimousineBookingCar extends StandardBookingCar
interface LimousineBookingCar extends StandardBookingCar {
    locationEnd:Location;
    serviceFee:number;
    isDrinking:boolean;
    carStop:string[];
}

// 5. สร้างตัวแปร limouBooking01
const limouBooking01:LimousineBookingCar = {
    bookingID: "B-01",
    username: "Mr.ChaCole",
    status: "Confirmed",
    locationStart: [20.300, 21.300],
    note: "Please park at in front of hotel",
    locationEnd: [42.000, 42.000],
    serviceFee: 99,
    isDrinking: true,
    carStop: ["ConvenienceStore"],
}

// 6. สร้างตัวแปร limouBookingList
const limouBookingList: LimousineBookingCar[] = [
    {bookingID: "B-02",
    username: "Mr.ChaBa",
    status: "Confirmed",
    locationStart: [20.300, 21.300],
    locationEnd: [42.000, 42.000],
    serviceFee: 99,
    isDrinking: true,
    carStop: ["ConvenienceStore"],}, 
    {bookingID: "B-03",
    username: "Mr.ChaCha",
    status: "Confirmed",
    locationStart: [20.300, 21.300],
    locationEnd: [42.000, 42.000],
    serviceFee: 99,
    isDrinking: true,
    carStop: ["ConvenienceStore"],}
]

console.log(limouBooking01,limouBookingList)