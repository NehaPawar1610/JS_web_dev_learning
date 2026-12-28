// Act as a named storage

const a=10// Redeclaration and Reassignment are not allowed- blocke scoped
var b=12
var b=10//Redeclaration and Reassignment are allowed- function scoped
let c=14
 c=13// Redeclaration is not allowed but Reassignment is allowed - block scoped
console.log(a,b,c)
