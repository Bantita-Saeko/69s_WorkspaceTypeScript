// 1. สร้าง type (union) Status
type Status = "Avaliable" | "Occupied" | "Maintenance";

// 2. สร้าง type (tuple) RoomDimension
type RoomDimension = [number,number];

// 3. สร้าง interface StandardRoom
interface StandardRoom {
    readonly RoomID:string,
    nameofRoom:string,
    status:Status,
    roomDimension:RoomDimension,
    note?:string
};

// 4. สร้าง interface HallRoom extends StandardRoom
interface HallRoom extends StandardRoom {
    maxofAmount:string,
    liveSystem:boolean,
    listofTools:string[]
}

// 5. สร้างตัวแปร seminaHall01
const seminaHall01:HallRoom = {
    RoomID: "R-01",
    nameofRoom: "saminar01",
    status: "Avaliable",
    roomDimension: [50,50],
    note: "Please clean room after use",
    maxofAmount: "30",
    liveSystem: false,
    listofTools : ["Microphone","Projector"]
}

// 6. สร้างตัวแปร seminaList
const seminaList:HallRoom[] = [
    {RoomID: "R-01",
    nameofRoom: "saminar01",
    status: "Avaliable",
    roomDimension: [50,50],
    note: "Please clean room after use",
    maxofAmount: "30",
    liveSystem: false,
    listofTools : ["Microphone","Projector"]},
    {RoomID: "R-02",
    nameofRoom: "saminar02",
    status: "Avaliable",
    roomDimension: [50,50],
    maxofAmount: "30",
    liveSystem: false,
    listofTools : ["Microphone","Projector"]
}
]

console.log(seminaHall01,seminaList)