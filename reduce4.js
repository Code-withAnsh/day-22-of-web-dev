//for better understanding see notes

var arr = [1,2,3,4];

var ans = arr.reduce(function(accumulator, key){
    return accumulator+key;

}, 0)
console.log(ans);

//2nd 
let arrr = [1,2,3,4];
let anss = arr.reduce(function(accumulator,key){
    return accumulator*key;
},1)//,1 isliye kyunki multiply kar rhe