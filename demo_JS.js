console.log("Yes we done linking of Js and html file")
let apple = 3
let strawbeery = 2
//let total = "Total fruite Quantity is :"+ (apple + strawbeery)+ "kg"
let total=`Total fruite Quantity is: ${apple + strawbeery}kg`
console.log(total)
console.log("lets deal with Unary operator")
let a=10
console.log(`number a=${a} \n Printing PostIncrement a++ = ${a++} \n Printing PreIncrement just after PostIncrement ++a = ${++a} \n`)
console.log("Lets understand Comparison operator\ncomparison operator ignore variable type or automatically convert data type, this behavior is called Type Coercion \n\nLoose Eqaulity(==) ")
b=10
c='10'
d='4'
console.log(`b=${b}\nc=${c}\nd=${d}`)
console.log(`b=${typeof b} c=${typeof c} \nb==c : ${b==c}\n`)
console.log("To deal with the conflict in the Loose Equality we use Strict Equality operator")
console.log("Strict Eqality(===)")
console.log(`b=${typeof b} c=${typeof c} \nb===c : ${b===c}\n`)
console.log("Less than (<)")
console.log(`b=${typeof b} d=${typeof d} \nb<d : ${b<d}\n`)
console.log("Less than or Equal to(<=)")
console.log(`b=${typeof b} d=${typeof d} \nb<=d : ${b<=d}\n`)
console.log("Greater than (<)")
console.log(`b=${typeof b} d=${typeof d} \nb>d : ${b<d}\n`)
console.log("Greater than or Equal to(<=)")
console.log(`b=${typeof b} d=${typeof d} \nb>=d : ${b>=d}\n`)
console.log("To deal with conflict in data type we can do following method\n1.Check wheather they are of same Data type using Strict Equality operator(===) \n2. If Data types are not same then make them of same Data type(Type conversion)\nE.g., ")
if(b===d){
   console.log(`same data type ${b>d}`)
}
else{
    console.log(`different data type, Type conversion done: ${b> Number(d)}`)
}

