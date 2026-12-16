interface PhotoSession {
    clientName: string,
    photos: number,
    pricePerPhoto: number
};

const getPhotoSessiosSummary = (sesion: PhotoSession): string => 
    `Client: ${sesion.clientName} | Photos: ${sesion.photos} -> Total Price: ${sesion.photos * sesion.pricePerPhoto} TWD`;

const samplePhotoSession: PhotoSession = {
    clientName: 'Mr.Cha',
    photos: 20,
    pricePerPhoto: 100
};

console.log(getPhotoSessiosSummary(samplePhotoSession));

// step1 : Arrow Function , Seperate Paremeters
const getTrainTicketTotal = (ticket: number, farePerTicket: number): string => `Tickets: ${ticket} -> Total Fare: ${ticket * farePerTicket} TWD `;

console.log(getTrainTicketTotal(200,29));

// step2 : Arrow Function , Interface
interface BookOrder {
    buyerName: string,
    copies : number,
    pricePerCopy : number
};

const getBookOrderSummary = (order: BookOrder): string => `Buyer: ${order.buyerName} | Copies: ${order.copies} -> Total Cost: ${order.copies * order.pricePerCopy} TWD `;

const sampleBookOrder: BookOrder = {
    buyerName: "Mr.Cha",
    copies: 20,
    pricePerCopy: 100
};

console.log(getBookOrderSummary(sampleBookOrder));
                                                                
// step 3 : 

