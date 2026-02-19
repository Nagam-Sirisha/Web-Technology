var marks = prompt("Enter the marks: ");
if(marks>=0 && marks<=100)
{
    if(marks<=100 && marks>=85)
    {
        console.log("A grade");
    }
    else if(marks<=84 && marks>=70)
        console.log("B grade");
        
    else if(marks<=69 && marks>=50)
        console.log("C grade");
    else
        console.log("Fail");
}
else
    console.log("Invalid marks");
    