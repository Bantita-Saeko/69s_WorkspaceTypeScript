//let = สามารถเปลี่ยนแปลงค่าได้
//const = ไม่สามารถเปลี่ยนแปลงค่าได้
//number = ตัวเลข
//string = ตัวอักษร use with "", '' 

let age:number = 20;
let title:string = 'Ink';

const tall:number = 173;
age = 150;

console.log(age)
console.log(title)
console.log(tall)

let name:string = 'PP'
let lastname:number = 200 

//boolean = true or false

let isActives:boolean = true;
let isInActives:boolean = false;

console.log(isActives)
console.log(isInActives)

//any = ข้อมูลอะไรก็ได้

let A:any = 90;
let B:any = 'Fruit';

//unknown = ข้อมูลไม่ทราบ \
let C:unknown = 'ff'
console.log(C)

C = 90;
console.log(C)

C=false;
console.log(C)

//undefined = ไม่ทราบข้อมูล ไม่มีประเภท
let c;
c=800;
console.log(c)

//null ค่าว่าง let b:null = null;

//Object 1
let user:{username:string; email:string; age:number; isAdmin:boolean;};

user = {
    username: 'JungJing',
    email: 'Jung@gmail.com',
    age: 26,
    isAdmin: false
};

//Object 2
let user2:{username:string; email:string; age:number; isAdmin:boolean;} = {
    username: 'JungJing',
    email: 'Jung@gmail.com',
    age: 26,
    isAdmin: false
};

console.log(user)

//Array
let student: string[] = ["Jung","Jib","Jub"];
let ages: number[] = [21,42,31]
console.log(student)
console.log(ages)

//Object + Array
type customer = {
    name:string,
    age:number
};

let data:customer[] = [
    {name: "Jib", age: 21},
    {name: "Jub", age: 31},
    {name: "Job", age: 41}
];