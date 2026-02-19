let text=document.getElementById("text");
let size=18;
var increase=()=>{
    size=size+2;
    text.style.fontSize=size+"px";
}
var decrease=()=>{
    size = size-2;
    text.style.fontSize=size+"px";
}