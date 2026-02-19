console.log(Date); //function()
console.log(Date());//Wed Nov 19 2025 09:30:08 GMT+0530 (India Standard Time)  // date and time modify(X)
console.log(new Date());//date and time modify--> yes
console.log(typeof Date()); //string
console.log(typeof new Date()); // object
var date = new Date();

//3 methods
console.log(date.toLocaleString());
console.log(date.toLocaleDateString());
console.log(date.toLocaleTimeString());


console.log(Date());
console.log(date.getDay()); //0-6
console.log(date.getDate()); //current date
console.log(date.getMonth()); // 0-11
console.log(date.getFullYear());// current year
console.log(date.getHours());//0-23
console.log(date.getMinutes());//0-59
console.log(date.getSeconds());//0-59

var dateModify=new Date(2003,11,9);
console.log(dateModify);

