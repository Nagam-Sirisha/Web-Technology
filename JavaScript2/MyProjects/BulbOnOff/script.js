var bulb = document.getElementById("bulb");

/*
function on(){
    bulb.src = "./../../../assest/images/bulbOn.jpg";
    bulb.alt="on";
}

function off(){
   bulb.src = "./../../../assest/images/bulbOff.jpg";
    bulb.alt="off";
}
*/
// var button = document.body.button();
// function onOff(){
// if(bulb.alt=="on")
// {
//     bulb.src = "./../../../assest/images/bulbOff.jpg";
//     bulb.alt = "off";
//     bulb.textContent="OFF";
    
// }
// else{
//     bulb.src = "./../../../assest/images/bulbOn.jpg";
//     bulb.alt = "on";
//     button.textContent="ON";
// }
//}

var mode = document.getElementById("msg");
var res = true;
var mode=()=>{
    if(res==true)
    {
        document.body.style.backgroundColor="black";
        res=false;
        mode.textContent="light";
    }
    else{
        document.body.style.backgroundColor="white";
        res=true;
        mode.textContent = "dark";
    }
}