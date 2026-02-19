// type casting also called as type coercion
/*
    1. Implicit typecasting
    +  --> 1. Addition of lhs and rhs number
       --> 2. concatation lhs or rhs is string
*/

//In js the boolean type of data is converted into 0 and 1 
// true --> 1
// false--> 0
console.log(2+3); //5
console.log(2+"3");//23
console.log(true+3);//4
console.log(true+false);//1 
console.log(2+"true");//2true
console.log("2"+true);//2true
console.log(2+4+"5");//65

// Except + all other operators.

//String into number (implicit)
//String is implicitly converted into number.

console.log(4-2); //2
console.log("4"-2);//2
console.log("5"*"5");//25
console.log(1-false);//1
console.log("1"*false);//0
console.log("1"/"0"); // infinity
console.log("2"%2);//0
// If the converted string is not a mathematical number then it gives us a output NaN(not a number)
console.log("true"-1);//NaN 
console.log(1-null);//1
console.log(0-undefined);//NaN
console.log(null-undefined);//NaN
console.log(2*3-false);//6

// ----------------------------

/* two NaN can never be same*/

/*
console.log(1+NaN);//NaN
console.log(NaN==NaN)//false
console.log(1*undefined);//NaN
console.log(undefined*undefined);//NaN
console.log(undefined==undefined);//true
*/
//case:3
//Boolean TypeCasting with respect to logical  operator  and (&&) or (||) not (!)

console.log("------------------------------");

console.log(!false); //true
console.log(!null);//true
console.log(!undefined);//true
console.log(!0);//true
console.log(!"");//true
console.log(!77);//false
console.log(!"hello");//false
console.log(!NaN);//true
console.log("-------------------------------");


//AND operator && //lhs or rhs
/* if lhs->false||lhs
      rhs->true ||rhs*/
// console.log(0 && false);
// console.log(5 && 0);
// console.log("" && undefined);
// console.log(null && 0);
// console.log(NaN && false);
// console.log( 1 && true);
// console.log(undefined && true);
// console.log(true && 0);
// console.log(4&&5&&4&&0&&null);
// console.log(5&&4&&4&&NaN&&5&&true);

//in simple terms where ever the lhs will not matches to the rhs it will return the "0";
// or else it will returns "1";
/*
A   B    A&&B
0   0      0 lhs
0   1      0 lhs
1   0      0 rhs
1   1      1 rhs
*/

// OR operator
/*
 case 1: if lhs->true ->lhs
 case 2: if lhs->false ->rhs
 */

console.log(0||1); //1
console.log(0||0); //0
console.log(4||5||0||true||5||0);
console.log(undefined||0);
console.log(1||0);
console.log(null||undefined);
console.log("NaN"||9);
console.log(4&&5||6||null);
console.log(8||6&&null);
console.log(null&&6||8||9);