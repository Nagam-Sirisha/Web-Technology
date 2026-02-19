// nestedFunction.html

//lexical reference
//last in first out[LIFO]
/* function parent()
{
    function child(){
         var a = 10;
       console.log(a);  
    }
    child();
    //  console.log(a);// reference error 
}
parent();*/

// child can inherit the properties from parent, but parent cannot inherit the properties from child.
/*
var b=10;
function f1(){
    function f2(){
        function f3(){
            var a = 10;
            function f4(){
                console.log(a);
            }
            f4();
        }
        f3();
        // console.log(a);//RE
        console.log(b);
    }
    f2();
}
f1();
*/

// console.log("start");

// when the inner function  trying to access the outer function variable then it is called closure.
// ****closure are formed for nested functions only.*****//

/*
function outer(){
    var a=10;
    function inner(){
        console.log(a);
    }
    inner();
}
outer();
*/

/*
function outer(){
    var x=100;
    function inner(){
        var a=10;
        console.log(x);
        function sub1(){
            console.log(a);
            console.log(x);
        }
        sub1();
    }
    inner();
}
outer();
*/  
// in the above examples 2 closures are formed.


function outer(){
    return function inner(){
        console.log("hello js!!");
    }
}
console.log(outer()); // whole inner function stored
console.log(outer); //outer function is stored
outer()(); // we can access the inner func.

