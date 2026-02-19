// nestedFunction.html

function outer(){
    var count=0;
    return function inner(){
        count=count+1;
        console.log(count);
    }
}
var res=outer();
res();
res();
res();
res();
/*
    note:-  -> outer() returned inner
            -> count will be destroyed
            -> but still the inner() remembers count bez of closure.
            -> inner forms a closure with count
*/