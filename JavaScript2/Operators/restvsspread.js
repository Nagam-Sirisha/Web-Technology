//we can use rest optr :-
/*
//************************** rest *********************************
//1. array destructing or object destructing
let arr =[1,2,3,4,5,6,7,8,9,10];
let [,,,,,...rest] =arr;
console.log(rest)//[6, 7, 8, 9, 10]

let obj = {
    x:10,
    y:20,
    z:true,
    a:null,
    b:0
};
let {x,a,...rest1}=obj;
console.log(rest1);// {y: 20, z: true, b: 0}

//2.function parameter
function totalSummary(...rest2){
    console.log(rest2.reduce((acc,val)=>acc+val));
    
}
totalSummary(1,2,3,4,5,6,9);
*/

//swapping of two varibales using array destructing 
// let v1=10;
// let v2=20;
// [v1,v2]=[v2,v1]
// console.log(v1,v2);

//**********************Examples*************************************//
/*
let students=["asha","priya","ravi","kiran","manu"];
let [leader,...others] =students;
console.log(leader);//asha
console.log(others);// ['priya', 'ravi', 'kiran', 'manu']

let user={
    name:"sirisha",
    age:23,
    gmail:"siri@gmail.com",
    password:"siri123"
};
// remove password before sending to frontend
let {password,...public}=user;
console.log(public);//{name: 'sirisha', age: 23, gmail: 'siri@gmail.com'}
*/
//**********************spread************************//
// if we use before =(equal to) it is rest , if we use after =(equal to) it is spread
//  = ...arr1 ---> spread
// arr1 ...=  ---> rest
let arr1=[10,20];
let arr2=[30,40]
let arr3=[...arr1,...arr2];
console.log(arr3);//[10,20,30,40]

//*************************Examples***********************//
let bucket1=["apple","banana"];
let bucket2=["grapes","mango"];
let mixedBucket = [...bucket1,...bucket2]
console.log(mixedBucket);//['apple', 'banana', 'grapes', 'mango']

let file1=["page1","page2"];
let filecopy=[...file1]
console.log(filecopy);// ['page1', 'page2']

let oldStudents=["asha","ravi"];
let newStudents=["manu","kiran"];
let allStudent=[...oldStudents,...newStudents]
console.log(allStudent);//['asha', 'ravi', 'manu', 'kiran']

let profile={name:"radhika",city:"Bangalore"};
let updatedProfile = { ...profile, profession: "Developer" };
console.log(updatedProfile);//{name: 'radhika', city: 'Bangalore', profession: 'Developer'}
