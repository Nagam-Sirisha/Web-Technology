/*
let emp={
    empName:"Sirisha",
    empId:234,
    designation : "Associate Software engineer",
    sal:30000,
    joiningYear:2026,
    company:"Accenture",
    address:
    {
        street:"friends colony",
        area:"Arjun reddy ",
        city:"Hyderabad",
        state:"TS"
    },
    skills:{
        frontend:["Html","css","js"],
        database:"SQL",
        backend:"java"
    }
};
console.log(emp);
console.log(emp.skills.frontend[0]);//Html
*/
/*
let student = {
  rollNum: 12345,
  name: "Sirisha",
  age: 22,
  DOB: "09-12-2004",
  phoneNum: 9876543210,
  address: "Chandanagar",
  gender: "Female",
  stuEducation:{
    ssc : 9.0,
    inter:94.6,
    Btech:7.97,
    master:{
      interview:9,
      time:8
    }
  }
};
console.log(student);
console.log(student.name);//Sirisha
console.log(student.stuEducation.inter);//94.6
console.log(student.stuEducation.master.interview);//9
*/

let employees = [
  {
    empName: "Sirisha",
    empId: 234,
    designation: "Associate Software engineer",
    sal: 30000,
    joiningYear: 2026,
    company: "Accenture",
    address: {
      street: "friends colony",
      area: "Arjun reddy ",
      city: "Hyderabad",
      state: "TS",
    },
    skills: {
      frontend: ["Html", "css", "js"],
      database: "SQL",
      backend: "java",
    },
    employeePunchTime:function(){
      console.log("09:30:22 AM");
    }
  },
  {
    empName: "Anitha",
    empId: 234,
    designation: "Associate Software engineer",
    sal: 30000,
    joiningYear: 2026,
    company: "Accenture",
    address: {
      street: "friends colony",
      area: "Arjun reddy ",
      city: "Hyderabad",
      state: "TS",
    },
    skills: {
      frontend: ["Html", "css", "js"],
      database: "SQL",
      backend: "java",
    },
  },
  {
    empName: "Sangi",
    empId: 234,
    designation: "Associate Software engineer",
    sal: 30000,
    joiningYear: 2026,
    company: "Accenture",
    address: {
      street: "friends colony",
      area: "Arjun reddy ",
      city: "Hyderabad",
      state: "TS",
    },
    skills: {
      frontend: ["Html", "css", "js"],
      database: "SQL",
      backend: "java",
    },
  }
];
console.log(employees);
console.log(employees[0].company);
console.log(employees[0].employeePunchTime());
// for(let i=0;i<employees.length;i++)
// {
//   console.log(employees[i].empName);
// }
for(let i of employees) // for of --> is for values
  console.log(i.empName);
// for in --> is for index values
