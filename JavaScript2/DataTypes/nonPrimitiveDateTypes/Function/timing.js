/*
setTimeout(()=> console.log("Hello world"),5000);
setInterval ( () => console.log("Hey"),2000);
*/
// this is to generate the dynamic clock.
/*
setInterval(()=>{
     var time = new Date();
     document.getElementById("clock").innerHTML = time.toLocaleTimeString();
},1000)
*/
// var res = setInterval(()=> console.log("🐒"),1000);
// here we are stopping the setInterval after 3sec.
//setTimeout(()=>clearInterval(res),3000); // clearInterval helps to stop the setInterval.


// when the click on the start , stop and reset button it should start the timer , 
// stop the timer and reset the timer.
var count=0;
var timer = document.getElementById("timer");
timer.textContent=count;
var stopId;
var startButton = () => {
  stopId = setInterval(() => (timer.textContent = count++), 1000);
};
var stopButton=()=>
{
    clearInterval(stopId);
}
var resetButton=()=>
{
    clearInterval(stopId);
    timer.textContent=0;
    count=0;
}