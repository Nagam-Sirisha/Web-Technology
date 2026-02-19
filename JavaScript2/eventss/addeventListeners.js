// let btnproceed=document.getElementById("proceed");
// btnproceed.addEventListener("mouseleave",()=>{
//     alert("button was successfully clicked");
// })
// let btnproceed=document.getElementById("proceed");
// btnproceed.addEventListener("click",()=>{
//     alert("button was successfully clicked");
// })

//Resizing the webpage
// keydown can access the btns like shift, ctrl, alt, delete ....
let btnproceed = document.getElementById("proceed");
btnproceed.addEventListener("keydown", (x) => {
  // alert("button was successfully clicked");
  console.log(x.key);
});

//checking the height&width of the page
window.addEventListener("resize", () => {
  console.log(window.innerWidth);
  console.log(window.outerWidth);
});