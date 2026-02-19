var circle = document.getElementById("circle");
var startButton = document.getElementById("start");
var stopButton = document.getElementById("stop");
var resetButton = document.getElementById("reset");

var timeLeft = 60;
circle.textContent=timeLeft;
var id = null;

startButton=()=>{
    if(id!==null) return;

    id = setInterval(()=>{
        if(timeLeft>0)
        {
            timeLeft--;
            circle.textContent=timeLeft;
        }
        else{
            clearInterval(id);
            id=null;
        }
    },1000);
};

stopButton=()=>{
    clearInterval(id);
    id=null;
}

resetButton=()=>{
    clearInterval(id);
    id=0;
    circle.textContent=timeLeft;
}