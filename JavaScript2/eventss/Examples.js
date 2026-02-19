/*
1) 
let changeText=()=>{
  document.getElementById("demo").textContent="clicked";
}
  */

/*2) 
let clickDiv=()=>{
  document.getElementById("div").style.width="500px";
  document.getElementById("div").style.height = "500px";
}
*/

/*
3)
let heartB= document.getElementById("heartbtn");
let count=0;
let heart=()=>{
  count++;
  if(count%2===1)
    heartB.style.color="red";
  else
    heartB.style.color="grey";
}
*/

/*4) 
let pEle=document.getElementById("p");
let c=0;
let count=()=>{
  c++;
  pEle.textContent=c;
}
*/

/*
5)
let img = document.getElementById("img");

img.onmouseover = () => {
  img.style.filter = "blur(6px)";
};

img.onmouseout = () => {
  img.style.filter = "blur(0px)";
};
*/

/*6) 
let divEle=document.getElementById("div");
divEle.onmouseover=()=> divEle.textContent="mouse inside";
divEle.onmouseleave=()=>divEle.textContent="mouse outside";
*/

/*7)
let buttonId=document.getElementById("btn");
buttonId.onmouseover=()=>buttonId.style.backgroundColor="yellow";
buttonId.onmouseleave=()=>buttonId.style.backgroundColor="white";
 */

/*8) 
let saveBtn=document.getElementById("save");
document.addEventListener("keydown",(e)=>{
  if(e.ctrlKey && e.key=='s')
      alert("saved")
});
*/

/*9) 
let inputField=document.getElementById("in");
inputField.onkeydown=(e)=>{
  if(e.key==="Escape")
    inputField.value="";
}
*/

/*10)  
let input=document.getElementById("txt");
input.addEventListener("input",function(){
  input.value=input.value.toUpperCase();
})
*/

