/*var date = new Date(22,11,2025,20);
var hour = date.getHours();
if(hour>=0 && hour<12)
    console.log("Good morning");
else if(hour>=12 && hour<16)
    console.log("Good afternoon");
else if( hour>=16 && hour <20)
    console.log("Good evening");
else if(hour>=20 && hour<25)
    console.log("Good night");
else
    console.log("Invalid input");
    
*/
let arr = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sept",
  "oct",
  "nov",
  "dec",
];
let days = ["sun", "mon", "tue", "wed", "thur", "fri", "sat"];
console.log(arr[new Date().getMonth()]);
console.log(days[new Date().getDay()]);