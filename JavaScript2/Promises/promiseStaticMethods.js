// let pr=new Promise((resolve,reject)=>{
// });

// //**************** Promise static methods ******************
// /*
// 1️⃣ Promise.resolve();
// 2️⃣ Promise.reject();
// 3️⃣ Promise.all();  ✔️💗
// 4️⃣ Promise.allSettled();
// 5️⃣ Promise.race();
// 6️⃣ Promise.any();
// */


// // console.log(Promise.resolve("Success"));
// /*[[PromiseState]]: "fulfilled"
// [[PromiseResult]]: "Success"*/
// //Promise.resolve("success").then(res=>console.log(res));//success

// // console.log(Promise.reject("Failed 404"));
// /*[[PromiseState]]: "rejected"
// [[PromiseResult]]: "Failed 404"*/
// // Promise.reject("Failure 404").catch(err=>console.log(err));//Failure 404


// /*
// // case -1 when all promises are resolved:-
// let p1 = new Promise((resolve, reject) => resolve("Promise 1"));
// let p2 = new Promise((resolve, reject) => resolve("Promise 2"));
// let p3 = new Promise((resolve, reject) => resolve("Promise 3"));
// let p4 = new Promise((resolve, reject) => resolve("Promise 4"));
// let p5 = new Promise((resolve, reject) => resolve("Promise 5"));
// console.log(Promise.all([p1,p2,p3,p4,p5]));
// Promise.all([p1, p2, p3, p4, p5]).then(allRes=>console.log(allRes)).catch(err=>console.log(err))
// /* ['Promise 1', 'Promise 2', 'Promise 3', 'Promise 4', 'Promise 5']
//     Promise.all() ---> it executes only when all promises are fullfilled
//     if any one promise is rejected all fulldilled promises will reject.
// */
// // Promise.all([p1, p2, p3, p4, p5]).then(Allres=>Allres.map(res=>console.log(res)));



// // case - 2 When any one promise is rejected/failed
// /*
// let p1 = new Promise((resolve, reject) => resolve("Promise 1"));
// let p2 = new Promise((resolve, reject) => resolve("Promise 2"));
// let p3 = new Promise((resolve, reject) => reject("rejected"));
// let p4 = new Promise((resolve, reject) => resolve("Promise 4"));
// let p5 = new Promise((resolve, reject) => resolve("Promise 5"));
// console.log(Promise.all([p1, p2, p3, p4, p5]));
// Promise.all([p1, p2, p3, p4, p5])
// */

// let p1 = Promise.resolve("Promise 1");
// let p2 = new Promise((resolve, reject) => resolve("Promise 2"));
// let p3 = new Promise((resolve, reject) => reject("rejected 3"));
// let p4 = new Promise((resolve, reject) => resolve("Promise 4"));
// let p5 = new Promise((resolve, reject) => reject("rejected 5"));

// console.log(Promise.allSettled([p1,p2,p3,p4,p5]));//Array(5)
// /*
// 0: {status: 'fulfilled', value: 'Promise 1'}
// 1: {status: 'fulfilled', value: 'Promise 2'}
// 2: {status: 'rejected', reason: 'rejected 3'}
// 3: {status: 'fulfilled', value: 'Promise 4'}
// 4: {status: 'rejected', reason: 'rejected 5'}
// */
// //Note :- 🔑If any one Promise is rejected/failed it will still give a fillfilled Promise.
// // 🔑 Hence Promise state will never reject catch() is not required.

// Promise.allSettled([p1,p2,p3,p4,p5]).then(res=>{
//     // console.log(res);
//     res.forEach(data=>{
//         console.log(data);        
//         if(data.status==="fulfilled")
//             console.log(data.value);
//         else
//             console.log(data.reason);
//     })
// })

/*
let products=fetch("https://fakestoreapi.com/products");
let users=fetch("https://fakestoreapi.com/users")
let cart=fetch("https://fakestoreapi.com/carts");
//if we not pass the url or any rejected are found it shows
//rejectes status for that object but remaining all will execute
let allSetteledResponse=Promise.allSettled([products,users,cart]);
console.log(allSetteledResponse);
allSetteledResponse.then(res=>{
    console.log(res);
    res.forEach((data,index)=>{
        console.log(data);
        if(data.status==="fulfilled")
            {
            data.value.json().then(value=>{
                console.log(value);
            })
        }
        else
            {
            console.log(data.reason);
        }
    })
})
*/



// 5. Promise.race()
let p1=new Promise(reslove=>{
    setTimeout(()=>console.log("promise 1"),3000)
})
let p2=new Promise(reslove=>{
    setTimeout(()=>console.log("promise 2"),3000)
})
// let p3=new Promise(reslove=>{
//     setTimeout(()=>cosnole.log("promise 3"),3000)
// })
let p3=new Promise((_,reject)=>{
    setTimeout(()=>reject("failed"),3000)});
console.log(Promise.race([p1,p2,p3]));