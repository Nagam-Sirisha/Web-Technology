let arr=[1,2,3,4];
//------------------------------forEach() ---------------------------------------------


/*arr.forEach((value,index,orgArr)=>{
    console.log(value);
    console.log(index);
    console.log(orgArr);
})

arr.map((value,index,orgArr)=>{
    console.log(value);
    console.log(index);
    console.log(orgArr);
})*/

// we use map() function more than forEach().
/*
    ArrayName.forEach(function(storedValueRef,index,originalArray){})
                        [or]
     ArrayName.forEach((storedValueRef,index,originalArray)=>{})   
      **  forEach() returns undefined. **                
*/

/*
    ArrayName.map(function(storedValueRef,index,originalArray){})
                        [or]
    ArrayName.map((storedValueRef,index,originalArray)=>{})
        **    map() returns the newArr   **
*/

//inputlength === outputlength
console.log(arr.forEach((val,index,orrArr)=>val)); // undefined
console.log(arr.map((val,index,orrArr)=>val));//[1,2,3,4]

// ------------------------------ filter() ----------------------------------
/*
    ArrayName.filter(function(storedValueRef,index,originalArray){})
                        [or]
    ArrayName.filter((storedValueRef,index,originalArray)=>{})
        **   filter() returns the newArr based on the given condition   **
*/
// inputlength != outputlength

console.log(arr.filter(val=>val>=2));//[2,3,4]


//-------------------- reduce() ----------------------------

let reduceArr=[10,20,80,90,100];

/*syntax 
    arrayName.reduce((acc,val,index,orgArr)=>{},initialValue) // inititalValue can skip
        if initialValue is not given accumulator takes the 0th index.
        this is used for operations like addition,subtraction,div,mul....
        it given output in single number
    */
console.log(reduceArr.reduce((acc,val,index,orrArr)=>acc+val)); //300

//----------------------------- sort() ---------------------

let nums=[10,100,80,76,55,90];
console.log(nums.sort()); //[10, 100, 55, 76, 80, 90] 
// it will sort in the strings format.
// if we want to sort in asc or desc we use below formula
console.log(nums.sort((a,b)=>a-b));//[10, 55, 76, 80, 90, 100] --> ascending order
console.log(nums.sort((a,b)=>b-a));//[100, 90, 80, 76, 55, 10] --> descending order

let products = [
  {name: "marker",count: 9,brand: "camlin",color: "red"},
  {name: "marker",count: 98,brand: "doms",color: "blue"},
  {name: "marker", count: 19, brand: "camlin", color: "black"},
  { name: "marker", count: 99, brand: "camlin", color: "black" },
  { name: "marker", count: 269, brand: "camlin", color: "black" },
];

let filteredValue=products.filter(product=>product.brand=="camlin" && product.color=="black");
console.log(filteredValue.reduce((acc,val)=>acc+val.count,0)); //387