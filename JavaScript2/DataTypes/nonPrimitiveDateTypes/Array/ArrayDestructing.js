let brands=["zudio","h&m","zara","levis","tokyo_talkies","addidas","crocs","puma"];

// without destructing

let brand1 = brands[0];
let brand2=brands[4]
console.log(brand1,brand2);//zudio tokyo_talkies

// syntax of destructing :- let/const/var [] = arrName; 

let [v1,v2]=brands;
console.log(v1,v2);//zudio h&m
let[,,v3,,,v4]=brands;
console.log(v3,v4);//zara addidas

//nested array
let arr=[10,20,40,[90,100,[true,false]],110]
let [,a1,,[,a2,[,a3]]]=arr;
console.log(a1,a2,a3);//20 100 false

//ex-1
let date = "2025-12-19";
date = date.split("-");
let [year,month,day]=date;
console.log(year,month,day);//2025 12 19

//ex-2
let response=["Ram","ram@gmail.com","India"];
let [name,email,country]=response;
console.log(name,email,country);//Ram ram@gmail.com India

let dateVal=new Date();
//ex-3
let months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
let [monthName] = [months[dateVal.getMonth()]];
console.log(monthName);//Dec

//ex-4
let days=["sun","mon","tue","wed","thur","fri","sat"];
let dayName=days[dateVal.getDay()];
console.log(dayName); //fri

