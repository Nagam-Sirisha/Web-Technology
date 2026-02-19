let emp1= {
    firstName :"nagam",
    lastName:"sirisha",
    // result:function()
    // {
    //     console.log("First name is "+this.firstName+" last name is "+this.lastName);
    // }
}
let printFullName=function(age,salary)
    {
        console.log(this.firstName+" "+this.lastName,age,salary);
    };

let emp2= {
    firstName : "kavya",
    lastName : "reddy",
    /*result:function()
    {
        console.log("First name is " + this.firstName + " last name is " + this.lastName);
    }*/
}
let emp3 = {
  firstName: "sangi",
  lastName: "naidu",
  /*result: function () {
    console.log(
      "First name is " + this.firstName + " last name is " + this.lastName
    );
  },*/
};
/*
printFullName.call(emp1);
printFullName.call(emp2);
printFullName.call(emp3);*/
//call() apply() bind() -- works same

/***************  Differences *************************/

printFullName.call(emp1,22,30000);
// printFullName.apply(emp1,22,30000);//Uncaught TypeError: CreateListFromArrayLike called on non-object
printFullName.apply(emp1, [22, 30000]);//nagam sirisha 22 30000
// printFullName.bind(emp1,25,32000);// no output
let res=printFullName.bind(emp1, 25, 32000);
res();
res();