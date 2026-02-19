
// 1. Anonymous function

var x = function()
{
    console.log("Anonymous function called...");
}
x();

// 2. Immediate invoking function or self-invoking function

(function demo()
{
    console.log("Self invoking function called");
})();// ---> IIF is called only once.
 var fe = (function ()
 {
    console.log("IIF called"); 
 })();

// 3.Arrow functions.

/*
var demo = () =>
{
    console.log("Arrow function1 ");
    console.log("Arrow function 2");
}
demo();

var demo2 = () => console.log("Arrow function");
demo2(); */

/*
var square = function (num)
{
    return num * num;   // explicit
}
console.log(square(4));
*/


var square = num => console.log(num*num);  // implicit
square(6); 

  /*
in the above example the return keyword & curly braces is skipped for single line .
If we write for more than 1 line we need to mention the return keyword and curly braces.
and we have skipped paranthesis for single parameter i.e num
*/

// 4. High order function 
// HOF accepts
// 5. Call back function 
// Call back function passes 

function a(para1,para2)
{
    console.log("a called");
    console.log(para1);
    para1();
    console.log(para2);
}

a(function b()
{
    console.log("b called");
},79);
