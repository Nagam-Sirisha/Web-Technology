//Explicit typecasting
//1.Number();
/*
console.log(Number("hello"));//NaN
console.log(Number("77"));//77
console.log(Number(NaN));//NaN
console.log(Number(""));//0
console.log(Number(undefined));//NaN
console.log(Number(0));
console.log(Number(null));
console.log(Number("     "));
*/

//2.ToString();
/*
console.log(String("hello"));
// var num = 9876;
// console.log(num.toString());
console.log(String(true));
console.log(Number.toString());
*/

//Task:
//addition of two numbers by collecting data from prompt
// var a=Number(prompt("a"));
// var b=Number(prompt("b"));
// console.log(${a}and${b} is ${a}+ ${b});
// console.log(a+b);

// var a=+(prompt("a"));
// var b=+(prompt("b"));
// console.log(${a}and${b} is ${a}+ ${b});
// console.log(a+b);

//3:Boolean
/*
console.log(Boolean(77));
console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(NaN));
console.log(Boolean("Hello"));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(true));
console.log(Boolean(false));
console.log(Boolean(" "));
console.log(Boolean(Number));
*/

//4:parseInt(reference)
//5:parsefloat(reference)

var x="23456.9";
console.log(parseInt(x)); //23456
console.log(parseFloat(x));//23456.9
var z="thanu";
console.log(parseInt(z));//NaN
var y="87";
console.log(parseInt(y));
console.log(parseFloat(y));
console.log(parseInt(null));//NaN
console.log(parseFloat(null));//NaN

