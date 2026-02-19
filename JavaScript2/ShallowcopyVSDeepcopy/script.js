//****************************** reference vs value ************************************//

/*  NOTE :- 1. All primitive compares with values.
            2. All non-primitive compares with reference.
*/
/*
let a = 20;
var b = 20;
console.log(a==b);//true

let c=true;
let d=true;
console.log(c==d);//true

let str1="hello"
let str2="hello"
console.log(str1==str2);//true

let arr1=[];
let arr2=[];
console.log(arr1==arr2);//false

let obj1={};
let obj2={};
console.log(obj1==obj2);//false

console.log([] == []);//false
console.log([]+[]);// empty string
console.log({}=={});//false
*/


//JSON - javascript object notation

/*
let obj={
    x:10,
    y:20,
    z:30
};
// typeof JSON --> object
let json={"x":10,"y":20,"z":40};// ❌ it is not allowed to create JSON... JSON will get from server.
console.log(JSON.stringify(obj));//{"x":10,"y":20,"z":30} --> converts objs into JSON
let jsonData=JSON.stringify(obj);
console.log(JSON.parse(jsonData));//{x: 10, y: 20, z: 30} --> it will convert JSON to obj

*/

// in js we can copy in 2 ways:
// shallow copy and deep copy 
let data={
    name:"sirisha",
    age:22,
    salary:25000,
    education:{
        ssc:9.0,
        inter:96.4,
        btech:7.97
    },
    skills:["Java","sql","react"]
}
/*
    in shallow copy we use spread operator for copying but it will perform shallow copy, means when we want 
    to modify the non-primitive , it will modified in both origial and copied data
    in deep copy we use JSON for copying here, it will perform deep copy, means when we want to modify the 
    non-primitive, it will not modifed in copied but it will modifies in original data
*/
// let copy = {...data};//shallow copy -- spread optr
let copy ={...data};
// let copy = JSON.parse(JSON.stringify(data)); // deep copy -- JSON
data.salary=30000;// salary will updated in data not in copy bex it is primitive data.
data.education.btech=8.0; // btech cgpa will change in both data and copy data bez it is object(non-primitive).
data.skills="html";
console.log("original data=",data);
console.log("copied data=",copy);

// Rules of JSON
let rules={
    name:"sirisha",
    age:undefined, // not allowed
    age:function(){ // not allowed

    },
    exception:Infinity, //not allowed
    specialNum:NaN, // not allowed
}
console.log(JSON.stringify(rules));





