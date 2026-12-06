// 1. สร้าง type (Union) Classes
type Classes = "Economy" | "Business" | "FirstClass"

// 2. สร้าง type (tuple) Destination
type Destination = [string,string]

// 3. สร้าง interface data
interface Passenger {
    name_surname:string;
    readonly passportNumber:string;
    classes:Classes;
    weightLaggauge?:number
}

// 4. สร้าง interface ticket
interface FlightBooking {
    readonly ticketID:string;
    destination:Destination;
    listname:Passenger[];
    coupons?:string
}

// 5. สร้างตัวแปร myBooking
const myBooking:FlightBooking = {
    ticketID: "T-010",
    destination: ["BKK", "TPE"],
    listname: [
        {name_surname: "JungJing", passportNumber: "AD30543", classes:"Business",weightLaggauge:23},
        {name_surname: "JungJing", passportNumber: "AD30543", classes:"Business"},
    ]
}

console.log(myBooking)