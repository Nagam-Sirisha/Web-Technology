"use strict"
console.log(this);// window object
function x()
{
    console.log(this); // undefined
}
x();

var x = 10;
let y = 20;

let obj = {
    // x:10,
    // y:20,
    access:function (){
        console.log(this.x); //10 --> it will always refer to 'current obj reference' i.e obj
        console.log(this.y); //20   
    }
}
console.log(obj);//{x: 10, y: 20, access: ƒ}
obj.access();