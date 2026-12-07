// 1. สร้าง type (union) Status
type Status = "Pending" | "Approved" | "Rejected";

// 2. สร้าง typy (tuple) SizeofBooth
type SizeofBooth = [number,number];

// 3. สร้าง interface StandardBooth
interface StandardBooth {
    readonly boothID:string;
    artistName:string
    sizeofBooth:SizeofBooth;
    statusofBooth: Status;
    special?:string;
};

// 4. สร้าง interface Featured Booth
interface FeaturedBooth extends StandardBooth {
    fee:number;
    isSportlight:boolean;
    category:string[];
}

// 5. สร้างตัวแปร featureBooth01
const featureBooth01:FeaturedBooth = {
    boothID: "B-001",
    artistName: "Mr.Chacole",
    sizeofBooth: [20,20],
    statusofBooth: "Rejected",
    special: "Free gift after bought",
    fee:29,
    isSportlight:false,
    category: ["Novel", "Game"],
};

// 6. สร้างตัวแปร featureBoothList
const featureBoothList:FeaturedBooth[] = [
    {boothID: "B-002",
    artistName: "Mr.Chacole",
    sizeofBooth: [20,20],
    statusofBooth: "Rejected",
    fee:29,
    isSportlight:false,
    category: ["Novel", "Game"],},
    {boothID: "B-003",
    artistName: "Mr.Chacole",
    sizeofBooth: [20,20],
    statusofBooth: "Rejected",
    special: "Free gift after bought",
    fee:29,
    isSportlight:false,
    category: ["Novel", "Game"],}
];

console.log(featureBooth01,featureBoothList);