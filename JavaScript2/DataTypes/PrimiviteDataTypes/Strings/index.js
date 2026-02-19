var str = "Javascipt is a programming language";
var str2="          8            ";
var str3="applekiwibanana";

console.log(str3.replace("e", 2));//appl2kiwibanana
console.log("apple".toUpperCase());//APPLE

console.log(str3.split());//['applekiwibanana']
console.log(str3.split(""));//['a', 'p', 'p', 'l', 'e', 'k', 'i', 'w', 'i', 'b', 'a', 'n', 'a', 'n', 'a']
console.log(str3.split(" "));//['applekiwibanana']
console.log("applemanagokiwi".split(" "));//['applekiwibanana']
console.log("apple,manago,kiwi".split(","));//['apple', 'manago', 'kiwi']
console.log("apple/manago/kiwi".split("/"));//['apple', 'manago', 'kiwi']
console.log("apple.manago.kiwi".split("."));//['apple', 'manago', 'kiwi']

console.log(str.includes("x")); //false
console.log("hello".includes("H"));//false
console.log("h ello".includes(" "));//true
console.log(str.indexOf("gu",3));//30
console.log(str.lastIndexOf("age"));//32
console.log("apple".indexOf("h"));//-1

console.log("Jspiders".slice());//Jspiders
console.log("Jspiders".slice(0));//Jspiders
console.log("Jspiders".slice(5));//ers
console.log("Jspiders".slice(9,0));//"" (Empty string)
console.log("Jspiders".slice(2,5));//pid
console.log("Jspiders".slice(-4));//ders
console.log("Jspiders".slice(-2));//rs
console.log("Jspiders".slice(-8,2));//Js
console.log("Jspiders".slice(4,-1));//der
console.log("Jspiders".slice(-2,-4));//""

console.log("apple".substring(3,0));//app
//if firstIndex>lastIndex it will swap to lastInex,firstIndex
console.log("apple".substring(0,3));//app
console.log("apple".substring(-8,-4));//""

console.log("jspiders".substr(0,2));//js
console.log("jspiders".substr(2,5));//pider
console.log("jspiders".substr(-1,4));//s
console.log("jspiders".substr(-4,2));//de

console.log(str2.trim());
console.log(str2.trimStart());
console.log(str2.trimEnd());

console.log("9".padStart(3,"*"));//**9
console.log("9".padEnd(10,"*"));//9*********
console.log(str3.repeat(3));//applekiwibananaapplekiwibananaapplekiwibanana

console.log("apple".at(1));// 1 --> same as charAt but supports negative value.
console.log("apple".concat(" is a fruit"));

var num="9652873963";
console.log("******"+num.slice(6));//******3963
console.log("*".repeat(6)+num.slice(6));//******3963

dayName="moNday";
switch (dayName.toLowerCase()) {
    case "monday":console.log("day 1");
    break;
    case "tuesday":console.log("day 2");
    break;
    default: console.log("Invalid day name");
    break;
}