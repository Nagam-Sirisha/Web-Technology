//-------------------- mouse event ---------------------------------

/*var clickMe = () => document.body.style.backgroundColor="pink";
var clickMeT = () => document.body.style.backgroundColor="blue";
var mOver = () => document.body.style.backgroundColor = "black";
var mLeave = () => document.body.style.backgroundColor = "yellow";
*/

// ----------- keyboard event -----------------------------------

let keyEvent=(e)=>console.log(e);

let enterKey=(e)=>{
    console.log(e);
    console.log(e.key);
    if(e.key==="Enter")
    {
        alert();
    }    
};

