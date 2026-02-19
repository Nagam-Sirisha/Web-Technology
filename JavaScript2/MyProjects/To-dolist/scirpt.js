let addTask=()=>{
    var input=document.getElementById("taskInput");
    var taskText= input.value;

    if(taskText=="")
    {
        alert("Please add a task")
        return;
    }
    let li=document.createElement("li");
    let taskSpan=document.createElement("span");
    taskSpan.innerHTML=taskText;


    taskSpan.onclick=()=>{
        if(taskSpan.style.textDecoration=="line-through")
        {
            taskSpan.style.textDecoration="none";
            taskSpan.style.color="black";
        }
        else{
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
        }
    };
    let deleteBtn=document.createElement("button");
    deleteBtn.innerHTML="X";
    deleteBtn.onclick=()=>{
        li.remove();
    };
    li.appendChild(taskSpan);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
    input.value="";
}