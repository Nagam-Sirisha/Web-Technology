// let car={
//     brand:"Mahindra",
//     mode:"xuv 7oo",
//     availability:true,
//     capacity:7,
//     color:["blue","black","white"],
//     "Y-O-M":2023
// }
// console.log(car); //retrive
// console.log(car.brand);
// console.log(car["brand"]);
// console.log(car["Y-O-M"]); //2023

// delete car["capacity"]; // delete a key(capacity)
// console.log(car);
// // update
// car.availability=false;
// console.log(car);
// // add
// car.price="40lac";
// console.log(car);


// /*MUST KNOW
// 1. key must be unique.
// 2. evaluate an expression as key u must use []
// */

// let obj ={
//     x:10,
//     y:20, // it will update the value
//     v:50, 
//     y:22
// };
// console.log(obj);

// let x ="username";
// /*let demo={
//     x:"mine"
// }
// {x:"mala"}*/

// let demo ={
//     [x]:"mine"
// }
// {username:"mala"}
// console.log(demo);


let marker={
    ink:"black",
    brand:"camil",
    price:25
}
console.log(marker);
console.log(marker.price);
marker.ink="blue"
console.log(marker);
marker.shape="cylinder";
delete marker.brand;
console.log(marker);
