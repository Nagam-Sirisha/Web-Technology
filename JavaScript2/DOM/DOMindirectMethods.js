/*var msge = document.getElementById("msg");
console.log(msge);
// msge.textContent="<i>Hello!!! Good Morning</i>"; ---> in textContent the html tag elements will not work.
msge.innerHTML = "<i>Hello!!! Good Morning</i>";*/

// var date = new Date();
// var dateElement = document.getElementById("date");
// // console.log(dateElement);
// // dateElement.textContent=date.toLocaleDateString();
// dateElement.innerHTML=`${date.toLocaleDateString()}`;
// var timeElement = document.getElementById("time");
// // console.log(timeElement);
// timeElement.textContent=date.toLocaleTimeString();
// timeElement.innerHTML=`<i>${date.toLocaleTimeString()}</i>`

// dateElement.style.color="purple";
// timeElement.style.backgroundColor="yellow";

// document.body.style.backgroundColor="pink";

// when we have more than 1 css property we use the property called cssText
// dateElement.style.cssText=`
//     color:white;
//     background-color:yellow;
//     padding:10px 20px;
//     border-radius:10px`
// ;

// dateElement.className="demo";
// dateElement.id="item";


// console.log(document.getElementsByClassName("date"));
/*
var classElement = document.getElementsByClassName("date");
console.log(classElement[0]);
console.log(classElement[1]);
classElement[0].id="uniqueTime";
classElement[1].id="uniqueDate";

var tagElementSpan = document.getElementsByTagName("span");
console.log(tagElementSpan);

var tagElementH1 = document.getElementsByTagName("h1");
console.log(tagElementH1);

tagElementH1[1].style.textAlign="center";

*/
// console.log(document.querySelector("h1"));
console.log(document.querySelectorAll("h1"));
console.log(document.querySelectorAll(".date")); 
