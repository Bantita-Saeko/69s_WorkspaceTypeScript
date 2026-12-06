// 1. สร้าง type (Union) hireLevel
type HireLevel = "Fulltime" | "PartTime" | "Intern";

// 2. สร้าง type (tuple) standardHour
type StandardHour = [number,number];

// 3. สร้าง interface ของ employee
interface Employee {
    readonly employeeID:string,
    username:string,
    hireLevel:HireLevel,
    contactEmial?:string
}

// 4. สร้าง interface ของ header
interface header extends Employee {
    responsibilityTeam: string,
    standardHour:StandardHour,
    amountofMember:number
}

// 5. สร้างตัวแปร teamleader01
const teamleader01:header = {
    employeeID: "E-001",
    username: "Cha",
    hireLevel: "Intern",
    contactEmial: "Cha@gmail.com",
    responsibilityTeam: "Front-End Team",
    standardHour: [10,40],
    amountofMember: 7
}

// 6. สร้างตัวแปร teamleader02
const teamleader02:header[] = [
    {    employeeID: "E-001",
    username: "Cha",
    hireLevel: "Intern",
    contactEmial: "Cha@gmail.com",
    responsibilityTeam: "Front-End Team",
    standardHour: [10,40],
    amountofMember: 7},
    {employeeID: "E-002",
    username: "ChaCoal",
    hireLevel: "Intern",
    responsibilityTeam: "Front-End Team",
    standardHour: [10,40],
    amountofMember: 7}
]

console.log(teamleader01);
console.log(teamleader02);