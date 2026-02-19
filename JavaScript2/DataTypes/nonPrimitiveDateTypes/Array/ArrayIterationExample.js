let arr=[1,2,3,4,5,7];
console.log(arr.map((val,index,orgArr)=>val-1));//[0, 1, 2, 3, 4, 6]
console.log(arr.filter((val)=>val%2!=0));// [1, 3, 5, 7]
let fruits=["apple","kiwi","orange"];
console.log(fruits.map(val=>val.toUpperCase()));//['APPLE', 'KIWI', 'ORANGE']

let numString =[10,20,30];
console.log(numString.map(str=>str.toString()));//['10', '20', '30']

let letters=['a','b','c']
console.log(letters.map((val,index)=>val+index));// ['a0', 'b1', 'c2']

//remove duplicates
let array=[10,1,10,4,5,3,4,5,3];
console.log(array.filter((val,index)=>array.indexOf(val)==index));//[10, 1, 4, 5, 3]

//adding +91
let phoneNums=["9652873963","9133489663","9866766440"];
console.log(phoneNums.map(val=>"+91"+val));// ['+919652873963', '+919133489663', '+919866766440']

console.log(phoneNums.map(val=>"*".repeat(6)+val.slice(-4))); //['******3963', '******9663', '******6440']

//minutes to hours
let mins=[60,120,180];
console.log(mins.map(val=>val/60));//[1, 2, 3]

let titles=["hello world","welcome to","hi hello"]
console.log(titles.map(title=>title.replace(" ","-")));//['hello-world', 'welcome-to', 'hi-hello']

let trueValues=[0,true,1,false,NaN,null,9,6];
console.log(trueValues.filter(val=>Boolean(val)));
console.log(trueValues.filter(val=>!Boolean(val)));

//------------------------------------------------------------------------------------------------------------------

let employees = [
  { ename: "sirisha", age: 23, gender: "F" },
  { ename: "anisha", age: 27, gender: "F" },
  { ename: "sangi", age: 23, gender: "F" },
  { ename: "anitha", age: 26, gender: "F" },
  { ename: "rani", age: 66, gender: "F" },
  { ename: "raju", age: 43, gender: "M" }
];

console.log(employees.map(names=>names.ename));
console.log(employees.filter(ages=>ages.age>25));
console.log(employees.filter(malGender=>malGender=="F"));

console.log(employees.
    filter(femaleGender=>femaleGender.gender=="F")
    .map(names=>names.ename)
);

let stars=["hello","moon","sun","code","js"];
console.log(stars.
    filter(names=>names.length%2==0)
    .map(rev=>rev.split("").reverse().join("")));
    //['noom','edoc','sj']

//------------------------------

let words=["js","java","html","css"];
console.log(words.filter(w=>w.length>3).map(w=>w.toUpperCase()));
