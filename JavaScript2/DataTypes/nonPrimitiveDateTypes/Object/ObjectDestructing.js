let obj={
    name:"sirisha",
    age:22,
    gender:"female",
    skills:["Java","Web","sql"],
    edu:{
        ssc:9.0,
        inter:94.6,
        btech:7.97,
        masters:{
            interview:9,
            college:"spec"
        }
    }
}

// old way
let ename=obj.name;
let eage=obj.age;
console.log(ename,eage); //sirisha 22

// new way
let {gender,skills:[s1,,s2],edu:{inter,btech},edu:{masters:{interview,college}}}=obj;
console.log(gender, s1, s2, inter, btech, interview, college);//female Java sql 94.6 7.97 9 spec

let arrOfObj = [{name:"sirisha",age:22},{name:"sangi",age:23}];
let [,{name}] =arrOfObj;
console.log(name); // sangi
