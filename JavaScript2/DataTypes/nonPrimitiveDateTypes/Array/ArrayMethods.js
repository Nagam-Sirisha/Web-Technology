let arr=[1,2,3,4];
let arr2=[12,3,7,0]
arr.push(2,3); //It will add elements at end of the array 
console.log(arr);
arr.pop();
console.log(arr); // it will remove the element from the last.
arr.unshift(true);
console.log(arr); // it will add the ele at first of the array.
arr.shift();
console.log(arr);// it will remove the ele at first index
arr.reverse();
console.log(arr); // it will reverse the elements
console.log(arr.at(-1)); // at() method supports negative indexing also.

// convert array to string --> 1)toString()  2)join()
// we join() method more

console.log(typeof arr.toString());// converted to string
console.log(arr.join(" "));//2 4 3 2 1 
// the difference between join() and toString() is that join() will separate with the given value.

var res=arr.concat(arr2);
console.log(res);

//reverse a string or palindrome
var s="sirisha"; 
console.log(s.split("").reverse().join(""));

// slice() splice()
//----------------------------------- slice() -----------------------------------------------
 /*In slice() it take two argument startIndex,endIndex---> startIndex included and endIndex excluded
    slice() extracts a part of the array.

   syntax:- arrName.slice(startIndex,endIndex)
    if startIndex > endIndex it will give me empty array []
    it allows negative values also
 */ 
let numbers = [1,2,3,4,5]; 
console.log(numbers.slice(1,3)); //[2,3]
console.log(numbers.slice(3,2));//[] 3>2
console.log(numbers.slice(-1));//[5]
console.log(numbers.slice(-5));//[1,2,3,4,5]

//-----------------------------------------splice()------------------------------

/*
splice() method will remove, adds, updates the array.
original array will change.
to make it mutable 

syntax :- arrName.splice(startIndex,deleteCount,item1, item2,.......)
*/

let num1=[10,20,30,40,50];
console.log(num1.splice(1,2));//[20,30] //removes elements
console.log(num1);// [10, 40, 50]

//for adding element deleteCount should be 0
num1.splice(2,0,30); // add 30 in 2nd index
console.log(num1); // [10, 40, 30, 50]
num1.splice(2,0,12,65); // adds elements from 2nd index
console.log(num1);// [10, 40, 12, 65, 30, 50]

// for updating deleteCount>0
num1.splice(3,2,23,90); // from 3rd index deleteCount=2 updating values 23,90
console.log(num1);//[10, 40, 12, 23, 90, 50]
num1.splice(1,3)
console.log(num1);