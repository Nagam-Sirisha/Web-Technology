// let pr=new Promise(function (resolve,reject){
//     console.log(resolve,reject);
    
// })
// console.log(pr);

// console.log(pr);
/*
[[Prototype]]: Promise
[[PromiseState]]: "pending"
[[PromiseResult]]: undefined
*/

/*
let obj={
    num:123,
    name:"sirisha",
    age:23,
}
let arr=["banana","kiwi","strawberry","peaches"]
let pr = new Promise((resolve, reject) => {
//   resolve(obj);
  reject(arr);
});
console.log(pr);
*/
/*
let loveResult=new Promise((resolve,reject)=>{
  let res=false;
  setTimeout(() => {
    if (res) {
      setTimeout(() => {
        resolve("😊🥰");
      });
    } else reject("😡🤬");
  }, 2000);
})
console.log(loveResult);
*/
/*
let foodStatus=new Promise((resolve,reject)=>{
  if(true)
    resolve("food is ready to serve!!");
  else
    reject("Oops!!....... we ran out of items")
})
// console.log(foodStatus);
let order=()=>{
  alert("Your order has been placed successfully");
  setTimeout(() => {
    foodStatus.then((res) => console.log(res));
    foodStatus.catch((res) => console.log(res));
  }, 2000);
}

*/
function boil(callback) {
  console.log("1️⃣Boil the water");
  callback();
}
function addMaggie(callback) {
  console.log("2️⃣Add the maggie");
  callback();
}
function addMasala(callback) {
  console.log("3️⃣Add the masala");
  callback();
}
function serve(lastStep) {
  console.log("4️⃣Serve hot maggie");
  lastStep();
}
boil()
  .then(() => addMaggie())
  .then(() => addMasala())
  .then(() => serve())
  .then(() => console.log("Done with the execution"));