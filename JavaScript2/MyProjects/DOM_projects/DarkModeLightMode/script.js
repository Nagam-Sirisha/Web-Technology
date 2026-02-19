let btn = document.getElementById("mode");

var res=true;
var dark=()=>{
    if(res==true)
    {
    document.body.style.backgroundColor="black";
    res=false;
    btn.textContent="light"
    }
    else
    {
        document.body.style.backgroundColor="white";
        res=true;
        btn.textContent="Dark"
    }
}
