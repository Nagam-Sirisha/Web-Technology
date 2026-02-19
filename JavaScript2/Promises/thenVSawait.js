let pr1=new Promise((resolve,reject)=>{
    setTimeout(() => {
        resolve("Promise is successful");
    }, 1000);
})
let pr2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise is successful");
  }, 3000);
});

async function getResult()
{
    // pr.then(res=>console.log(res));
    let res=await(pr1);
    console.log(res);
    console.log("p-1 --------------------"); 
     let res2 = await pr2;
     console.log(res2);
     console.log("p-2 --------------------"); 
}
getResult();