// 1. สร้าง type (union) Level
type Level = "Beginner" | "Intermediate" | "Advanced";

// 2. สร้าง type (tuple) DurationTimes
type DurationTimes = [number,number];

// 3. interface StarndardCourses
interface StarndardCourses {
    readonly coursesID:string;
    coursesName:string;
    coursesLevel:Level;
    coursesDuration:DurationTimes;
    linkofDocumentation?:string;
};

// 4. interface AdvancedCoureses
interface AdvancedCoureses extends StarndardCourses {
    coursesTax:number;
    mockTest:boolean;
    listofTopic:string[];
};

// 5. สร้างตัวแปร intensive01
const intensive01:AdvancedCoureses = {
    coursesID: "C-01",
    coursesName: "Thai-Subject",
    coursesLevel: "Beginner",
    coursesDuration: [3,4],
    linkofDocumentation: "https://www.Cha.com",
    coursesTax: 399,
    mockTest: true,
    listofTopic: ["How to say thank you"]
};

// 6. สร้างตัวแปร intensiveList
const intensiveList:AdvancedCoureses[] = [
    {coursesID: "C-02",
    coursesName: "English-Subject",
    coursesLevel: "Beginner",
    coursesDuration: [3,4],
    coursesTax: 399,
    mockTest: true,
    listofTopic: ["How to say thank you"]}, 
    {coursesID: "C-03",
    coursesName: "English-Subject",
    coursesLevel: "Beginner",
    coursesDuration: [3,4],
    coursesTax: 399,
    mockTest: true,
    listofTopic: ["How to say thank you"]}
]

console.log(intensive01,intensiveList)