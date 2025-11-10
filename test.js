const x = 10;
const y = 20;

console.log(x+y);

function add(a,b){
    console.log(a+b);
}

add(5,25);
add(25,49);

function multiply(a,b){
    return a*b;
}

let result = multiply(2,6);
console.log(result);

class MyClass {
    xx=100;
    yy=200;

    addNumbers(){
        console.log(this.xx + this.yy);
    }
}
let ceo1 = new MyClass();
ceo1.addNumbers();

let students = {
    "name": "vijay",
    "surname": "Dabkara"
}

console.log(students.name);