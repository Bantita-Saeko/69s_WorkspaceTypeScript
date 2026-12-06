// 1.สร้าง type (union) Status
type Status = "Paid" | "Pending" | "Cancelled";

// 2.สร้าง type (tuple) location
type Location = [number,number]

// 3.สร้าง interface listMenu
interface ListMenu {
    nameofMenu:string;
    amountofGlass:number;
    notes?:string
};

// 4.สร้าง interface listOrder
interface ListOrder {
    readonly orderID:string;
    nameofResturant:string;
    status:Status;
    location:Location;
    listmenu:ListMenu[];
    shippingFee?:number
}

// 5.สร้าง deliveryOrder
const deliveryOrder: ListOrder = {
    orderID: "O-01",
    nameofResturant: "Ken-Resturant",
    status: "Pending",
    location: [21.000,34.000],
    listmenu: [
        {nameofMenu:"Kao_Pad_Krapao", amountofGlass:4, notes: "pls pay me TT"},
        {nameofMenu:"Kao_Pad", amountofGlass:5}
    ],
    shippingFee:30
}

console.log(deliveryOrder);