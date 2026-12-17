/* 
Assignment1: 
Problem: 
Count the number of words in a sentence. 
Input: “I am learning javascript” 
Output: 4
*/

let sentence = "I am learning javascript";
console.log("Given sentence is:",sentence); // Given sentence is: I am learning javascript

// Remove extra spaces and split the sentence into words
let words = sentence.split(" ");

let count = words.length;

console.log("Number of words in a sentence is:",count); //Number of words in a sentence is: 4


/* 
Assignment2: 
Problem: 
Remove duplicate characters from a string. 
Input: “Programming” 
Output:Progamin
*/

let str1 = "Programming";
let result1 = "";

for (let i = 0; i < str.length; i++) {
    if (!result.includes(str1[i])) {
        result1 = result1 + str1[i];
    }
}

console.log("Original String:", str); //Original String: Programming
console.log("After Removing Duplicates:", result); //After Removing Duplicates: Progamin





let str2 = "javascript";

let result2 = str2.charAt(0).toUpperCase() + str2.slice(1); //slice(1) means extracts characters from index 1

console.log("Original String:", str2); //Original String: javascript
console.log("Capitalized String:", result2); //Capitalized String: Javascript

/* 
Assignment4: 
Problem: 
Remove all spaces from a string. 
Input: “Welcome to learn playwright” 
Output:”Welcometolearnplaywright”
*/

let str3 = "Welcome to learn playwright";

let result3 = str3.replaceAll(" ", ""); //replaceAll() replaces every space with an empty string.

console.log("Original String:", str3); //Original String: Welcome to learn playwright
console.log("After Removing Spaces:", result3); //After Removing Spaces: Welcometolearnplaywright


/* 
Assignment5: 
Problem: 
Find the number of characters in a string with and without using length.
*/

//Method 1: Using length


let str4 = "JavaScript";

let charCount = str4.length;

console.log("Number of characters:", charCount); //Number of characters: 10


//Method 2: Without Using length
//We can use a for...of loop and a counter variable.


let str5 = "TypeScript Programming";
let charcount = 0;

for (let char of str5) {
    charcount++;
}

console.log("Number of characters:", charcount); //Number of characters: 22

/* 
Assignment6: 
Problem: 
Count the number of vowels in a string. 
Input:”Javascript” 
Output: 3
*/

let str6 = "Javascript";
let strCount=0;

for(let i=0; i<str6.length;i++)
{
    let char = str6[i].toLowerCase();

    if ("aeiou".includes(char)) {
        strCount++;
    }
}
console.log("Number of vowels:", strCount); //Number of vowels: 3


/* 
Assignment7: 
Problem: 
Reverse a string given string
string: 'Learn Playwright with Js'
*/


let str7 = "Learn Playwright with Js";
let reverse = "";

for (let i = str7.length - 1; i >= 0; i--) 
{
    reverse = reverse + str7[i];
}

console.log("Original String:", str7); //Original String: Learn Playwright with Js
console.log("Reversed String:", reverse); //Reversed String: sJ htiw thgirwyalP nraeL
