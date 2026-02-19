let obj = {
    x:10,
    y:20,
    z:300
} 
// return type is array
console.log(Object.keys(obj));// ['x', 'y', 'z']
console.log(Object.values(obj));//[10, 20, 300]
console.log(Object.entries(obj));
//Object.freeze() & Object.seal()

/*
Object.freeze(obj);//it converts to immutable obj
obj.x=20;// ❌
obj.newValue="sirisha";// ❌
console.log(obj); //{x: 10, y: 20, z: 300}
*/

Object.seal(obj);// it will also freeze but it allows only update
obj.x=11; // ✔️
obj.newValue="srisha";// ❌
delete obj.z;// ❌
console.log(obj);
