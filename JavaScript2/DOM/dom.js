// index.html


console.log(window);
console.log(window.document);
console.log(document.head); //direct methods
console.log(document.body);
console.log(document.title); // to access the direct methods we can directly use.
document.title="Document Object Model";
console.log(document.title);
document.title=new Date().toLocaleTimeString();
console.log(document.title);
document.title = `current time is ${new Date().toLocaleTimeString()}`;//string interpolation
console.log(document.title);