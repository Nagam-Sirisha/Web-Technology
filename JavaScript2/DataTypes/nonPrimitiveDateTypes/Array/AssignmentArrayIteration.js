//15 examples on map() and filter()

//-------------- map() method ----------------------------


let arr1=[1,2,3,4];
//1. double all the elements
console.log(arr1.map(val=>val*2));

let names=["sirisha","anisha","anitha","sangi"]
// 2. add prefix to the name
console.log(names.map(val=>"Ms. "+val));

let veggies=["BRINJAL","POTATO","PALAK"]
// 3. convert to lower case
console.log(veggies.map(val=>val.toLowerCase()));

let timeInMins=[90,65,30,105];
//4. convert minutes to seconds
console.log(timeInMins.map(val=>val*60));

//5. sum of value and index
let ar=[1,3,4,9,6];
console.log(ar.map((val,index)=>val+index));//[1, 4, 6, 12, 10]

//6. prices with 18% GST
let prices=[100,200,300];
console.log(prices.map(val=>(val*18)/100));// [18, 36, 54]

//7. Add 10 to each element
console.log(ar.map(val=>val+10));//[11, 13, 14, 19, 16]

//----------------filter() method -------------------------

 
let arr2=[1,43,98,76,99,101];
//1. print odd index values
console.log(arr2.filter(index=>index%2==0));

//2. filter values shorter than array length.
console.log(arr2.filter(val=>val<arr2.length));

//3. filter values who are eligible to vote
let age=[12,87,55,9];
console.log(age.filter(val=>val>18));

//4. filter name longer than length 4
console.log(names.filter(val=>val.length>4));//['sirisha', 'anisha', 'anitha', 'sangi']

//5. filter negative values.
let numbers=[-1,9,0,-5,99,-444];
console.log(numbers.filter(val=>val>0));//[9, 99]