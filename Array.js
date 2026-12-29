var arr=["Neha",20,90.74,true]
console.log(arr)
console.log(arr[2])
arr[1]=21
console.log(arr[1])
console.log(`Length of Array is ${arr.length}`)

// Inbuilt Funtions of array

var arr2=[12,31,89,58]
console.log(arr2)
//pop() - Removes last element of the array
var a=arr2.pop()
console.log(`Poped element is ${a}`,"\nArray after pop funtion", arr2)

//push(value) - Insert Element at the end of the array
arr2.push(16)
console.log("Array after push funtion", arr2)

//shift() - Removes the first element of the array
var b=arr2.shift()
console.log(`shifted element is ${b}`,"\nArray after shift funtion",arr2)

//unshift(value) - Insert Element at the starting of the array
arr2.unshift(2)
console.log("Array after unshift funtion", arr2)  

