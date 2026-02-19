// homogenous array --> same values
let a=[true,false];
let b = ['Sirisha',"Strings",`Array`];
let c = [1,0.0,NaN,Infinity,-9865,999];
// for(let i=0;i<c.length;i++)
// {
//     console.log(c[i]);
// }
// for(let arrayValues of c)
//     console.log(arrayValues);
for(let arrayIndex in c) // --> this will give index values
    console.log(arrayIndex);    

// heterogenous array --> combination of different values.
let d = [1,"Strings",true,NaN];

console.log(a[0]); // true
console.log(b[3]); // undefined
console.log(c[3]); //Infinity
console.log(c.length); //6
console.log(c[c.length-1]);//999

// adding / updating

d[0]="One"; //updating
console.log(d[0]); //One
d[5]=true; // adding
console.log(d); // ['One', 'Strings', true, NaN, empty, true]

// delete 

delete d[5];
console.log(d); // empty 
console.log(d[5]); // undefined  --> if we want to access the deleted element we will get undefined

let mustKnow = [1,2];
mustKnow[9]="s";
console.log(mustKnow); //[1, 2, empty × 7, 's']
mustKnow[4] =null;
console.log(mustKnow);//[1, 2, empty × 2, null, empty × 4, 's']

let nestedArray = [1,2,[5,6,7,[1,2,7,[7,5],8]],9,1,0]
console.log(nestedArray);//[1, 2, Array(4), 9, 1, 0]
console.log(nestedArray[2][3][3][1]); //5
console.log(nestedArray.length);//6

let out =[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]];
console.log(out.length); //1
