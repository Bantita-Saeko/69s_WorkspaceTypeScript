// for Loop (Array) [For...of]

const lightColor:string[] = ["Red","Green","Blue"];

for(const Colors of lightColor) {
    console.log(Colors);
}

lightColor.forEach (x => {
    console.log("forEach : ", x)
})

// Example

const Cortises:string[] = ["Seonghyeon","Juhoon","Keonho","James","Martin"];

for(const cortis of Cortises) {
    console.log(cortis);
};

// for Loop (Array) [For...in]
// (Key <--- : Type)
const user = {
    name: "Mr.Cha",
    age: 23,
    country: "Thailand"
}

for(const key in user) {
    console.log(key, user[key as keyof typeof user])
}

// While Loop (don't sure but have condition) 
// (check data before loop)

let num: number = 1;

while(num <= 5) {
    console.log(num);
    num++;
}

console.log("Out")

let num2: number = 10;

while(num2 >= 9){
    console.log(num2);
    num2--
}

console.log("Out2")


//Do...While (do it then check later)

let num3: number = 1;

do {
    console.log("รอบที่ ", num3);
    num3++
} while (num3 <= 5);

console.log("Out3")

// Loop + Array + Object 

type Product = {
    name: string
    price: number
}

let product: Product[] = [
    {name: "notebook", price: 49},
    {name: "book", price: 89}
];

// use for..of (for easy)

for (let x of product) {
    console.log(x.name, "ราคา : ", x.price);
    console.log(`ชื่อสินค้า: ${x.name} | ราคา: ${x.price} บาท`);
}


//// use for..of (for number)
let count: number[] = [1,2,3,4,5];

count.forEach(x => {
    console.log(x)
});

//// use for..of (for string)
let title: string[] = ['A', 'B', 'C', 'D'];

title.forEach (x => {
    console.log(x)
});