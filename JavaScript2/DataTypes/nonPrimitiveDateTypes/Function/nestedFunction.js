/*function demo()
{
    console.log("Demo function called..");
    function call(){
        console.log("call function called...");
        function invoked(){
            console.log("invoked function called");
        }
        invoked();
    }
    call();
}
demo();
*/

// if we call any function outside of the scope it will throw an error called reference error.
// we can access the function delcaration stmt before declaration bez it is hoisted.

/*
let a=()=>{
    console.log("a called");
    let b=()=>{
        console.log("b called");
        let c=()=>{
            console.log("c called");
        }
        c();
    }
    b();
}
a();
*/
// we cannot access the function expressions before declaration bez it is not hoisted.

//ex:

console.log("start");
function f1(){
    console.log("f1");
}
console.log("GEC");
function f2(){
    console.log("f2");
    f1();
    console.log("F2");
}
f2();
console.log("GEC");
console.log("stop");