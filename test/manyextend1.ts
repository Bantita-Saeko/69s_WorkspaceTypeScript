// 1. สร้าง type (union) TypeofDiscount
type TypeofDiscount = "Percentage" | "FixedAmount";

// 2. สร้าง type (tuple) DurationofCoupons
type DurationofCoupons = [string,string];

// 3. สร้าง interface DataIdentify
interface DataIdentify {
    readonly couponsID:string;
}

// 4. สร้าง interface DataTimes
interface DataTimes {
    durationofCoupons: DurationofCoupons;
    note?:string;
}

// 5. สร้าง interface SpecialCoupons extends DataIdentify, DataTimes
interface SpecialCoupons extends DataIdentify, DataTimes {
    typeofDiscount:TypeofDiscount;
    valueofDiscount:number;
    isActivate:boolean;
    categoryofProduct:string[];
}

// 6. สร้างตัวแปร flasCoupon01
const flasCoupon01: SpecialCoupons = {
    couponsID: "C-001",
    durationofCoupons: ["2026-12-9", "2016-12-16"],
    note: "Please don't sell it to other TT",
    typeofDiscount: "Percentage",
    valueofDiscount: 99,
    isActivate: true,
    categoryofProduct: ["Food", "Toy"]
}

// 7. สร้างตัวแปร flasCouponList
const flasCouponList: SpecialCoupons[] = [
    {couponsID: "C-002",
    durationofCoupons: ["2026-12-9", "2016-12-16"],
    typeofDiscount: "Percentage",
    valueofDiscount: 99,
    isActivate: true,
    categoryofProduct: ["Food", "Toy"]},
    {couponsID: "C-003",
    durationofCoupons: ["2026-12-9", "2016-12-16"],
    typeofDiscount: "Percentage",
    valueofDiscount: 99,
    isActivate: true,
    categoryofProduct: ["Food", "Toy"]}
]

console.log(flasCoupon01,flasCouponList);