// this storage will be stored upto 10mb.

// key must be string.

// localStorage will be permantely store the data, when data is removed.
/*localStorage.setItem("EmpName","Sirisha");
localStorage.setItem("PhoneNumber","9133489663");
localStorage.setItem("Address","chandanagar");
console.log(localStorage.getItem("Address")); //chadanagar

console.log(localStorage);
console.log(sessionStorage);



//sessionStorage will be temporarily stored the data, when the data is removed it will also remove the data
// the data will be stored in the form of objects.
sessionStorage.setItem("Age",21);
sessionStorage.setItem("Pincode",500050);
console.log(sessionStorage.getItem("Age"));*/


localStorage.setItem("Empid",123);
localStorage.setItem("EmpDesg","Associate software engineer");
localStorage.setItem("EmpName","Sirisha");

var localData = localStorage.getItem("Empid");
console.log(localData);
// localStorage.removeItem("EmpDesg");  --> This will clear the particular item in the localStorage.
// localStorage.clear(); --> this will clear the entire data present in the localStorage.

sessionStorage.setItem("EmpId",456);
sessionStorage.setItem("Empdesg","Tester");
sessionStorage.setItem("Empname","Sangi");
var sessionData = sessionStorage.getItem("Empname");
console.log(sessionData);
