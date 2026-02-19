// var date = new Date();
// var spanTag= document.getElementsByTagName("span");

// function getCurrentDate()
// {
//     // console.log();
//     spanTag[0].innerHTML = date.toLocaleDateString();
// }
// function getCurrentTime()
// {
//     // console.log();
//     spanTag[1].innerHTML = date.toLocaleTimeString();
// }


// function generateOTP()
// {
// var otp="";
// for(i=1;i<=4;i++)
// {
//     var res = Math.round(Math.random()*8);
//     otp+=res;
// }
// console.log(otp);
// alert(`your otp is ${otp}`)
// }


var boxDiv=document.getElementById("box");
function red(){
    boxDiv.style.backgroundColor = "red";
}
function yellow()
{
boxDiv.style.backgroundColor = "yellow";
}
function pink()
{
    boxDiv.style.backgroundColor = "pink";
}

function generateRandomColor()
{
    var rValue=Math.floor(Math.random()*256);
    var gValue=Math.floor(Math.random()*256);
    var bValue = Math.floor(Math.random() * 256);
    boxDiv.style.backgroundColor=`rgb(${rValue},${gValue},${bValue})`
}