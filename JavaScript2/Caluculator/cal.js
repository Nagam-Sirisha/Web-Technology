var num1 = 2;
var num2 = 2;
var value = prompt(); 

switch (value) {
    case "1":
        {
            console.log(num1+num2);
        }
        break;
    case "2":
        {
            console.log(num1 - num2);
        }
        break;
    case "3":
        {
            console.log(num1 * num2);
        }
         break;
    case "4":
        {
            console.log(num1/num2);   
        }
         break;
    case "5":
        {
            console.log(num1%num2);
        }
        break; 
    case "6":
        {
            console.log(num1 ** num2);
        }
         break;
    default:
        {
        console.log("Invalid input");
        }
        break;
}