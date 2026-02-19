var n=-987123.4567890;
console.log(typeof n); //number
console.log(typeof 56789); //number
console.log(typeof 0); //number

var str="Hi!! I'm Sirisha"
console.log(typeof str); //string
console.log(typeof '',typeof "",typeof ``); // string  string string

//`backtick --> ES-6 `
console.log(`my hobbies are: 
    1.reading 
    2.cooking
    3.sleeping `);//template string

    console.log(`hi i'm a "student"`); 

var a = 10;
var b=20;
console.log("The addition of "+a+" and "+b+" is "+(a+b));
console.log("The addition of ",a," and ",b," is ",a+b);

console.log(`The addition of ${a} and ${b} is ${a+b}`); //string interpolation

console.log(typeof true , typeof false); //boolean

var c;
console.log(c); // undefined
var obj=null;
console.log(obj,typeof obj); // null 'object'
var obj1={};
console.log(typeof obj); //object
//{} same as null keyword

console.log(3456789234567892345678923456789234567345678345678923456782345678n); //bigInt

// var fname="sirisha";
// var lname = "sirisha";
// console.log(fname==lname); //it compares value -- true

var fname = Symbol("siri");//symbol is a contructor
var lname=Symbol("siri");
console.log(fname==lname); // it compare refernce -- false