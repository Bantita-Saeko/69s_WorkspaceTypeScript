let num1:number = 0;
let num2:number = 0;

num1=10;
num2=20;

console.log(num1+num2);
console.log(num1-num2);
console.log(num1*num2);
console.log(num1/num2);
console.log(num1%num2);
console.log(num2%num1);

num1++;
num2--;

console.log(num1)
console.log(num2)

// && เป็นจริงทั้งคู่
if (num1 < 15 && num2 > 18){
    console.log('Yes');
} else {
    console.log('No')
}

// || เป็นจริงอันใดอันนึง
if (num1 < 10 || num2 > 18){
    console.log('Yes');
} else {
    console.log('No')
}

// != ไม่เท่ากับ , = เท่ากับ
if (num1 != 10){
    console.log('Yes');
} else {
    console.log('No')
}

// === ค่าตรงกันมั้ย
console.log(num1===11)
console.log(num2==19)
console.log(num1>=11)
console.log(num1>11)
console.log(num1<=10)
console.log(num2<20)
console.log(num1 != 12)

let a:unknown = 12;
console.log(a !== 12)