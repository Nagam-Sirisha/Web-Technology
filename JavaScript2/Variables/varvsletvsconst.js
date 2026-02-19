//var have global scope
/* {
    var a=10;
    console.log(a);
}
console.log(a);
*/

//let and const have block scope
/*
{
    const a=10;
    console.log(a);
}
console.log(a);
*/

/*
var ename="sirisha";
ename="n sirisha";
console.log(ename); // can be modified
let salary = 10000;
salary=25000;
console.log(salary); // can be modified
const dob="09-12-2004"
// dob="12-09-2004";
console.log(dob);//type error❌
*/

/*
var a;
a=10; 
console.log(a);//10
let b;
b=20;
console.log(b);
const c;//syntax error❌
c=30;
console.log(c);
*/

/*
// let and const will not allow duplicates and it wont allow re-declaration. it will throw synax error.
let id = 123;
let id= 567;
console.log(id);
*/

//var belongs to window scope and const & let belongs to script scope
var a = 10;
let b= 20;
const c=30;
console.log(a);//10
console.log(window.a);//10
console.log(window.b);// undefined
console.log(window.c);// undefined

let obj = {
    x:10,
    y:20
};
console.log(obj.x);//10
console.log(obj.z);//undefined
