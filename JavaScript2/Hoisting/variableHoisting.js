console.log("Start");
console.log(a);//hoisted undefined
var a = 2;
console.log(a);
console.log(b); //hoisted but TDZ reference error
const b = 3;
console.log(b);
console.log(c);//hoisted but TDZ reference error   
let c = 4;
console.log(c);
console.log("End");
