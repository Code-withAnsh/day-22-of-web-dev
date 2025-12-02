//remove duplicate values from an array
let arr = [1,2,2,2,2,3,3,3,3,3,1,1,1,4,4,4,4,7,7,7,5,5,5]
let ans = [...new Set(arr)];// new Set convert karta hai repeating value ko one time value me but answer hume array me nhi milega set me milega 
// [...] laga dene se wo array me convert kar dega
console.log(ans)