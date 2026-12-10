const getBikeRentalSummary = (
    bikeModel:string,
    hours:number,
    ratePerHour:number
): string => `Bike: ${bikeModel} (${hours} hours) -> Total: ${hours * ratePerHour} TWD`;

console.log(getBikeRentalSummary("ModelY",2,20));

interface LaundryPack {
    customerName: string,
    items: number,
    pricePerItem: number
};

const getLaundryPackSummary = (
    pack:LaundryPack): string =>
    `Customer: ${pack.customerName} | Items: ${pack.items} -> Total Cost: ${pack.items * pack.pricePerItem} THB`;

const sampleLaundry:LaundryPack = {
    customerName: "Mr.Cha",
    items: 10,
    pricePerItem: 10
};

console.log(getLaundryPackSummary(sampleLaundry));
      
// Interface + Array
interface DrinkItem {
    drinkName: string,
    price: number
}


