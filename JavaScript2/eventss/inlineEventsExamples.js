let colors =(e)=>
    {
        if(e.key==='r')
            document.body.style.backgroundColor="red";
        else if(e.key==="b")
            document.body.style.backgroundColor = "blue";
        else if(e.key==="g")
            document.body.style.backgroundColor = "green";
        else if(e.key==="y")
            document.body.style.backgroundColor = "yellow";
    };
let message = document.getElementById("msg");

    let nameEvent = (e)=>
    {
        if(e.key==="Enter")
            message.textContent="welcome "+e.target.value;
    }