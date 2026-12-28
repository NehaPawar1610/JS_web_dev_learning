# JS_web_dev_learning
This repo contains all codes that are done during learning JavaScript
using VS Code + Live Server

# JavaScript :
Make website Functional , Programming language
We can use console for JS codes(Console: Go to inspect, Clear console : CTRL+L)
JS uses REPL concept: Read-Evaluate-Print-loop
Variable: Name of a storage location or container


**Variable:**
Simply the name of a storage location
variable have value and a address
e.g., age=23
here,
age is variable and 23 is value

**Data Types in JS**
Unlike C, C++, java the Js automaticlly detect the type of varialbel do not require to mention type explicitly
Number

Boolean

String

Undefined

Null

BigInt

Symbol

Use Typeof to see data type of any variable

Boolean:
Shows true or false values(in lowercase)

String:
String are text or sequence of characters including space in single or double quotes
can also create empty string with space and without space

e.g.,
>let str=" ";
>let str1="";
String Indices:
Each character in string got a position starting from 0(0 based indexing), space also got a position
We can access a particular character using indexing
e.g.,
>let name="neha"
>name[1]
result:e
>name.length
result:4

Concatenation:
Adding strings together, use + sign
If we do concatenation with number then that number will be string type
e.g.,
>"hello"+1
result:'hello1'

Numbers:
Integers both positive and negative(45,-50)
Floating number (4.6, -8.9)

NaN in JS:
The NaN global property is a value representing Not-a-Number.
e.g.,
>0/0= NaN
here,
NaN represents a number which invalid like answer of 0/0
The Typeof  NaN is Number
The result of operations (+,-,*,/ etc.,)performed on NaN will be NaN
e.g: NaN-1
NaN*1
      NaN+NaN
      etc;


Undefined:
A variable that has not been assigned a value is of type undefined
e.g.,
>let a;
>Typeof a;
result: undefined

Null:
The null value represents the intentional absence of any object value.
To be explicitly assigned
e.g.,
>let a=null;
>Typeof a;
result: null


**Operations in JS** 
Arithmetic Operation: 
a+b
here ,
a and b are Operands
+is operator

Addition: +

Subtraction: -

Multiplication: *

Division: /

Modulo: %

Exponentiation(power operator): **


**Operator Precedence:**
This is the general order of solving an expression
(In below table precedence are in high-to-low)
 

1       	( ) Circle bracket

2	        ** Exponentiation(solve expression in right to left)

3         	*,/,%(solve expression in left to right)

4	        +,- (solve expression in left to right)

 e.g: 7/1*4
         Both have same precedence so go from Left to Right
	 when we go Left to Right division operation comes first so it will perform first then multiplication operation will performed
 

Comments in JS:
//

Assignment operator
+=
-=
*=
/=


Unary Operator:
Increment ++ (var+=1)
Decrement -- (var-=1)

Pre-increment(Change, then use)

e.g., 1:
>++var
>let age=10;
>let newAge= ++age;
here, First age will increment(Change) i.e. a=11
then value of age will be assign to newAge(Use) i.e. newAge=11
>
e.g., 2:
> let age=5
> ++age(Directly printing (++age))
result:6
>age (printing (age))
result:6
Increment then display(Change, then use)


Post-increment(Use, then change)

e.g., 1:
>var++
>let age=10;
>let newAge= age++;
here, First value of age will be assigned to newAge(Use) i.e. newAge=10
then age will increment(Change) i.e. a=11

e.g., 2:
>let age=5
>age++(Directly printing (age++))
result:5
>age(printing (age))
result:6
Display then increment(Use, then change)

(Same in Pre-Decrement and Post-Decrement as in Pre-Increment and Post-Increment)

Comparison Operators
Comparison operators used to compare 2 values
output is in Boolean type

> Greater than
>=	Greater than or Equal to
<	Less than
<=	Less than or Equal to
==	Equal to
!=	Not Equal to
comparison operator ignores type
e.g.,  (on console)
5== '5' : true
5>'4' : true
(during comparison there are two diff types of operands i.e string and number. Comparison operator only check value not type)

We use triple equal to compare type as well as value
e.g.,
>5==='5' 
: false

Character comparison is done by there Unicode
>'a'=='A'
:false
JS Unicode of 'A':41 , 'a':61
