// Example 1 : Function (no return)

function noReturn(name: string) {
    console.log(name)
}

noReturn('Test: noReturn')

// Example 2 | Function (has return)

function calProduct(qty: number, price: number):number {

    let cal: number = qty * price;
    return cal;
}

calProduct(20, 100);
console.log(calProduct(20, 100));

// Example 3 | Arrow Function

const add = (qty: number, price:number): number => {
    return qty * price }

console.log("Example 3 | Arrow Function --> ", add(20, 100));

// Example 4 | Generic 

function check<T> (num: T): T {
    return num;
}

console.log("Example 4 | Generic -->", check(50))