// 1. สร้าง unitPrice เป็น number, quantity เป็น number, shippingFee เป็น number
const totalCost = 
    (unitprice:number, 
    quantity:number, 
    shippingFee:number): 
    number => (unitprice * quantity) + shippingFee;

console.log(totalCost(20,3,20));

// 2.
const drinkOrderSummary = (
    drinkName:string,
    cups:number,
    priceperCup:number
): string => `Drink: ${drinkName} (${cups} cups) -> Total: (${cups * priceperCup})`;

console.log(drinkOrderSummary("Juice",2,99));

// 3.
const ticketSummary = (
    visitorName:string,
    tickets:number,
    ticketPrice:number
): string => `Visitor : ${visitorName} | Tickets: ${tickets} -> Total: ${tickets * ticketPrice} THB`;

console.log(ticketSummary("Mr.Cha",2,99));

// 4.
const tripSummary = (
    travelName:string,
    days:number,
    dailyBudget:number
): string => `Traveler: ${travelName} | Duration: ${days} days -> Total: ${days * dailyBudget} TWD`;

console.log(tripSummary("Mr.Cha",7,100));

// 5.
const montlyExpenseSummary = (
    category:string,
    month:number,
    monthlyAmount:number
): string => `Category: ${category} (${month} months) -> Total Expense: ${month * monthlyAmount} THB`;

console.log(montlyExpenseSummary("Travel",2,999));






// 6.
const equipmentRentalSummary = (
    equipmentName:string,
    days:number,
    ratePerDay:number
): string => `Equipment: ${equipmentName} (${days} days) -> Rental Cost: ${days * ratePerDay} THB`;

console.log(equipmentRentalSummary("Brooms",2,20));

// 7.Interface with Arrow function
interface StudioPass {
    memberName:string,
    sessions:number,
    pricePerSession:number
};

const getStudioPassSummary = (passData: StudioPass):
 string => `Member : ${passData.memberName}, (${passData.sessions} sessions)
 -> Total: ${passData.sessions * passData.pricePerSession} THB`;

const sampleStudio: StudioPass = {
    memberName: "Mr.Cha",
    sessions:5,
    pricePerSession:20
};

console.log(getStudioPassSummary(sampleStudio));

// 8.
interface MuseumPass {
    visitorName: string,
    exhibits: number,
    feePerExhibit: number
};

const getMuseumPassSummary = (
    pass:MuseumPass): string => `Visitor ${pass.visitorName} | Exhibits: ${pass.exhibits} -> Total Fee: ${pass.exhibits * pass.feePerExhibit} TWD`;
    
const sampleMuseumPass:MuseumPass = {
    visitorName: "Mr.Cha",
    exhibits: 2,
    feePerExhibit: 99
};

console.log(getMuseumPassSummary(sampleMuseumPass));


// 9.
interface WorksshopPass {
    participantName:string,
    sessions:number,
    feeperSession:number
};

const getWorkshopSummary = (workshop:WorksshopPass): string =>
    `Paricipant: ${workshop.participantName} | Sessions: ${workshop.sessions} -> Total Cost: ${workshop.sessions * workshop.feeperSession} THB;`;

const sampleWorkshop:WorksshopPass = {
    participantName: "Mr.ChaCha",
    sessions: 2,
    feeperSession:99
}

console.log(getWorkshopSummary(sampleWorkshop));

// 10.
interface GymPass{
    memberName: string,
    visits: number,
    ratePerVisit: number
};

const getGymPassSummary = (pass:GymPass): string =>
    `Member: ${pass.memberName} | Visits ${pass.visits} -> Total Payment: ${pass.visits * pass.ratePerVisit} TWD`;

const sampleGymPass:GymPass = {
    memberName: "Mr.Chacole",
    visits:3,
    ratePerVisit:99
};

console.log(getGymPassSummary(sampleGymPass));

// 11.
interface CourePack {
    studentName: string,
    lessons: number,
    feePerPerson: number
};

const getCoursePackSummary = (pack: CourePack): string =>
    `Student: ${pack.studentName} | Lessons: ${pack.lessons} -> Total Fee: ${pack.lessons * pack.feePerPerson} THB`;

const sampleCoursePack:CourePack = {
    studentName: "Mr.ChaYen",
    lessons: 2,
    feePerPerson: 300
};

console.log(getCoursePackSummary(sampleCoursePack));

// 12.
interface TourPackage {
    guestName: string,
    stops: number,
    feePerStop: number
};

const getTourPackageSummary = (tour: TourPackage): string =>
    `Guest: ${tour.guestName} | Stops: ${tour.stops} -> Total Cost: ${tour.stops * tour.feePerStop} TWD`;

const sampleTour:TourPackage = {
    guestName: "Mr.ChaThai",
    stops: 2,
    feePerStop: 199
};

console.log(getTourPackageSummary(sampleTour));