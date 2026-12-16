/*

JavaScript Practice: Type Coercion & Explicit Conversion
===========================================================

Problem 1 — UI Price and Quantity
A product page returns the following values as strings:
let price = "500";
let quantity = "3";
Calculate the total price.

Expected Output:
1500

Problem 2 — UI Price + Tax
The UI returns:
let price = "1000";
let tax = "200";
Calculate the final price.

Expected Output:
1200

Problem 3 — Understand + Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual + expected);

Problem 4 — Understand - Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual - expected);

Problem 5 — UI Value and Assertion
A UI displays:
100
The automation code receives it as:
let actualPrice = "100";
let expectedPrice = 100;
Check the result of:
console.log(actualPrice == expectedPrice);
console.log(actualPrice === expectedPrice);

Problem 6 — Fix the Assertion
The following automation code is failing:
let actualPrice = "500";
let expectedPrice = 500;
console.log(actualPrice === expectedPrice);

Modify the code so that the assertion gives:
true

Problem 7 — Environment Variable
An automation framework reads the timeout from an environment variable:
let timeout = "30000";
Convert it into a number and print:
The value
Its data type

Expected Output:
30000
number

Problem 8 — Order ID
An API returns:
let orderId = 12345;
Convert the order ID into a string and create:
ORDER-12345

Problem 9 — Boolean API Value
An API returns:
let status = "true";
Convert this value into an actual Boolean.

Expected Output:
true
boolean

Problem 10 — Input Field Value
A Playwright test retrieves a quantity from an input field:
let quantity = "5";
The expected quantity is:
let expectedQuantity = 5;

Problem 11 — Calculate Cart Total
An e-commerce application provides:
let price = "799";
let quantity = "2";
let discount = "100";
Calculate:
(price × quantity) - discount

Expected Output:
1498

Conditional Satements Program
=================================
Assignment1: 
Problem: 
Write a JavaScript program to check whether a number is even or odd. 

Assignment2: 
Problem: 
Print the day of the week based on number (1–7). 
What you will use here? If-else or switch case? 

Assignment 3: 
Problem: Write .js script that evaluates a test case result based on HTTP 
response status code the program should use Nested if..else statements to 
determine result message.  
Instructions:  
1.create a new file named testResult.js Inside the file declare variable to store 
status code Let responseCode=200;  
2.use if else Nested statements to evaluate response code and print status 
message  
3.Use the following logic for result evaluation: I 
f response Code is 100-199→print: Informational  
If response Code is 200-299→print: successful  
If response Code is 300-399→print: Redirectional  
If response Code is 400-499 →print: Client Error 
If response Code is 500-599→print: Server Error For any other code →print 
Unkown Status code  
4.Run script using node testResult.js  

Assignment 4
Problem:  Write a script that suggests what clothing to wear based on the 
current temperature The program should use if...else or if...else if statements to 
determine the suggestion.  
Instructions: 1. Create a new file named weather.js. Inside the file, declare a 
variable to store the temperature,  
for example: let temperature = 28;  
2. Use if...else or if...else if statements to decide and print the clothing 
suggestion based on the temperature 
3. Use the following logic for clothing suggestion:  
If temperature is above 35°C Print: wear light cotton clothes  
◦ If temperature is between 20°C and 35°C Pint: Normal casual wear  
○ If temperature is between 10°C and 19°C Print: Wear a jacket  
○ If temperature is below 10°C Print: stay indoors, it's too cold! Run the script 
using: node weather.js  
Test Cases to Try: • temperature = 40 • temperature = 28 . temperature- 15  

Assignment5:  
Problem: Create a Javascript that checks whether the given username and 
password match the predefined login credentials using simple variables 
Instructions:  
1. Create a new file named login.js.  
2. Inside the file, do the following: Declare two variables for user input: let 
enteredUsername = "Priyanka"; // Keep changing  
let enteredPassword = "Nigade":;//Keep changing (Change "some _ value" to 
simulate different test cases.)  
Declare two predefined credentials:  
const correctusername = "admin@emalil.com",  
const correctPassword = "admin@123";  
3. Use an if...else statement to compare: If both enteredusername and 
enteredPassword match the correct credentials, print: Login Successful 
Otherwise, print: Invalid credentials Run the script using: node login.js

*/


/*
Problem 1 — UI Price and Quantity
A product page returns the following values as strings:
let price = "500";
let quantity = "3";
Calculate the total price.
*/

let price = "500";
let quantity = "3";
console.log(`The Typeof value stored in "price" variable is:`+typeof price);  //string
console.log(`The Typeof value stored in "quantity" variable is:`+typeof quantity); //string

//string-->number
let productPrice=Number(price);
console.log(`After Type casting, Typeof value stored in "price" variable is:`+typeof productPrice);//number
let productQuantity=Number(quantity);
console.log(`After Type casting, Typeof value stored in "quantity" variable is:`+typeof productQuantity);//number

//Calculate the total price
let totalPrice = productPrice * productQuantity
console.log("The total price in Number type is:"+totalPrice);//1500
console.log(typeof totalPrice);

//A product page returns the following values as strings 
// number-->string
let prodReturnprice=String(totalPrice);
console.log("The total product price return in String type is:"+prodReturnprice);

console.log(typeof prodReturnprice);//string

console.log("***********************************");

/*
Problem 2 — UI Price + Tax
The UI returns:
let price = "1000";
let tax = "200";
Calculate the final price.
*/
let uiPrice = "1000";
let uiTax = "200";

//string-->number
let uiPrice1=Number(uiPrice);
console.log(typeof uiPrice1);//number
let uiTax1=Number(uiTax);
console.log(typeof uiTax1);//number

//Calculate the final price.
let finalPrice=uiPrice1+uiTax1;
console.log("The total price in Number type is:"+finalPrice);

//A product page returns the following values as strings 
// number-->string
let prodReturnprice1=String(finalPrice);
console.log("The total product price return in String type is:"+prodReturnprice1);

console.log(typeof prodReturnprice1);//string

console.log("**********************************");

/*
Problem 3 — Understand + Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual + expected);//10020
*/

let actual1 = "100"; //string
let expected1= 20;//number
let result1=console.log(actual1 + expected1);//10020
console.log(typeof result1);//undefined
console.log(`The output of console.log(actual + expected) is:`+result1);//undefined

console.log("********************************");

/* 
Problem 4 — Understand - Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual - expected);
*/
let actual2 = "100"; //string
let expected2= 20;//number
let result2=console.log(actual2 - expected2);//here "100" coerced into number 100-20=80
console.log(typeof result);//undefined
console.log(`The output of console.log(actual - expected) is:`+result2);//undefined

console.log("****************************");

/* 
Problem 5 — UI Value and Assertion
A UI displays:
100
The automation code receives it as:
let actualPrice = "100";
let expectedPrice = 100;
Check the result of:
console.log(actualPrice == expectedPrice);
console.log(actualPrice === expectedPrice);
*/
let actualPrice1 = "100";
let expectedPrice1 = 100;
console.log(actualPrice1 == expectedPrice1);
console.log(actualPrice1 === expectedPrice1);
console.log(`The output of console.log(actualPrice == expectedPrice) is:`+(actualPrice1 == expectedPrice1)); //true  //loose equality
console.log(`The output of console.log(actualPrice === expectedPrice) is:`+(actualPrice1 === expectedPrice1));//false  //strict equality

console.log("*************************************");

/* 
Problem 6 — Fix the Assertion
The following automation code is failing:
let actualPrice = "500";
let expectedPrice = 500;
console.log(actualPrice === expectedPrice);

Modify the code so that the assertion gives:
true
*/

let actualPrice2 = "500";
let expectedPrice2 = 500;
console.log("The actualPrice === expectedPrice is:"+(actualPrice2 === expectedPrice2));//false

console.log("The TypeOf value actualPrice is:"+typeof actualPrice2);
console.log("The TypeOf value expectedPrice is:"+typeof expectedPrice2);


//string---->Number 
let typeCasteActualPrice2 = Number(actualPrice2)
console.log("The actualprice is type cast from string to Number is: "+typeof typeCasteActualPrice2);

console.log("After modified the code, The actualPrice === expectedPrice is:"+(typeCasteActualPrice2 === expectedPrice2));

console.log("*********************************");

/* 
Problem 7 — Environment Variable
An automation framework reads the timeout from an environment variable:
let timeout = "30000";
Convert it into a number and print:
The value
Its data type

Expected Output:
30000
number
*/

let timeout = "30000";
console.log("The environment Variable stored timeout value is:" +timeout);
console.log("The environment Variable stored timeout datatype is:"+typeof timeout);

//Convert string into a number and print:
let updatedDatatypeTimeout=Number(timeout);//30000
console.log("The converted value is:"+updatedDatatypeTimeout);
console.log("The Typecasted Datatype is:"+typeof updatedDatatypeTimeout);

console.log("*******************************8");


/* 
Problem 8 — Order ID
An API returns:
let orderId = 12345;
Convert the order ID into a string and create:
ORDER-12345
*/

let orderId = 12345;
console.log(`The orderId is: ${orderId} and its initially defined datatype is: ${typeof orderId}`);
//Convert the order ID into a string
let conOrderID = String(orderId);
let createOrderID="ORDER-"+conOrderID
console.log(conOrderID);//12345
console.log(createOrderID);//ORDER-12345

console.log(`The orderId is created: ${createOrderID} and its converted datatype is: ${typeof conOrderID}`);

console.log("****************************");

/* 
Problem 9 — Boolean API Value
An API returns:
let status = "true";
Convert this value into an actual Boolean.

Expected Output:
true
boolean
*/

let status1 = "true";
console.log(`The actual status is: ${status1} and its datatype is: ${typeof status1}`);

let stringtoBoolean = Boolean(status1);
console.log(`The status is:${stringtoBoolean} and its converted datatype is: ${typeof stringtoBoolean}`);

console.log("*************************");

/* 
Problem 10 — Input Field Value
A Playwright test retrieves a quantity from an input field:
let quantity = "5";
The expected quantity is:
let expectedQuantity = 5;
*/
let quantity1 = "5"; //5
let expectedQuantity = 5;//5
console.log(`Before change the given quantity is: ${quantity1} and datatype is:${typeof quantity1}`);
console.log(`Before change the given expectedQuantity is: ${expectedQuantity} and datatype is:${typeof expectedQuantity}`);

let actualQuantity = Number(quantity1);

console.log(`After change the given quantity is: ${actualQuantity} and datatype is:${typeof actualQuantity}`);


console.log(`Both actual and expected quantity matches as: ${actualQuantity === expectedQuantity}`);

console.log("****************************");

/* 
Problem 11 — Calculate Cart Total
An e-commerce application provides:
let price = "799";
let quantity = "2";
let discount = "100";
Calculate:
(price × quantity) - discount

Expected Output:
1498
*/
let proPrice = "799";
console.log(typeof proPrice); //string

let ProQuantity = "2";
console.log(typeof ProQuantity);//string
let discount = "100";
console.log(typeof discount);//string

let cartTotal = (proPrice * ProQuantity) - discount;
console.log(`Total Cart value is: ${cartTotal} and its datatype is ${typeof cartTotal}`);// here automatic coersion processed as number type.
//Total Cart value is: 1498 and its datatype is number


console.log("*******************************");


/* 
Assignment 1: 
Problem: 
Write a JavaScript program to check whether a number is even or odd.
*/

let num = 10;//9

if (num % 2 === 0) {
    console.log(num + " is an Even number"); //10 is an Even number
} 
else {
    console.log(num + " is an Odd number");//9 is an Odd number
}

console.log("*************************");

/* 
Assignment 2: 
Problem: 
Print the day of the week based on number (1–7). 
What you will use here? If-else or switch case? 
*/

let day=5;

switch(day)
{
    case 1: console.log("Monday");
    break;

    case 2: console.log("Tuesday");
    break;

    case 3: console.log("Wednesday");
    break;

    case 4: console.log("Thursday");
    break;

    case 5: console.log("Friday");//Friday
    break;

    case 6: console.log("Saturday");
    break;

    case 7: console.log("Sunday");
    break;

    default: console.log("Invalid day number");   
}


