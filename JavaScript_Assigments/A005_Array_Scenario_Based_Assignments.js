/* 
1. Employee Management System Scenario: 
A company stores employee names in an array. 
Question: 
Declare an array with employee names "Rahul", "Priya", "Amit" and 
perform the following operations: 
1. Add "Sneha" to the employee list  
2. Remove the last employee from the list  
3. Add "Manager" at the beginning of the list  
4. Remove the first employee from the list 
*/

let empNames=["Rahul", "Priya", "Amit"];
console.log("Original Employee List:",empNames); //Original Employee List: [ 'Rahul', 'Priya', 'Amit' ]

// 1. Add Sneha at the end
empNames.push("Sneha");
console.log("After push:",empNames); //After push: [ 'Rahul', 'Priya', 'Amit', 'Sneha' ]

// 2. Remove the last employee
empNames.pop();
console.log("After pop:",empNames); //After pop: [ 'Rahul', 'Priya', 'Amit' ]

// 3. Add Manager at the beginning
empNames.unshift("Manager");
console.log("After unshift:",empNames); //After unshift: [ 'Manager', 'Rahul', 'Priya', 'Amit' ]

// 4. Remove the first employee
empNames.shift();
console.log("After shift:",empNames); //After shift: [ 'Rahul', 'Priya', 'Amit' ]

/* 
2. Shopping Cart Application Scenario: 
An e-commerce website manages products in a shopping cart. 
Question: 
Declare an array with "Mobile", "Laptop", "Mouse" and: 
1. Add "Keyboard" to the cart  
2. Display all products in reverse order  
3. Convert all cart items into a single string separated by " | "  
*/


let cart = ["Mobile", "Laptop", "Mouse"];

console.log("Original Cart:", cart); //Original Cart: [ 'Mobile', 'Laptop', 'Mouse' ]

// 1. Add Keyboard to the cart
cart.push("Keyboard");
console.log("After Adding Keyboard:", cart); //After Adding Keyboard: [ 'Mobile', 'Laptop', 'Mouse', 'Keyboard' ]

// 2. Display all products in reverse order
let reversedCart = cart.reverse();
console.log("Reverse Order:", reversedCart); //Reverse Order: [ 'Keyboard', 'Mouse', 'Laptop', 'Mobile' ]

// 3. Convert cart items into a single string separated by " | "  
let cartString = cart.join(" | ");
console.log("Cart Items as String:", cartString); //Cart Items as String: Keyboard | Mouse | Laptop | Mobile


/* 
3. Browser Tabs Automation Scenario: 
A browser automation framework tracks currently opened tabs. 
Question: 
Declare an array with "Google", "YouTube", "ChatGPT" and: 
1. Close the last opened tab  
2. Add "GitHub" as the first tab  
3. Display tabs in reverse order 
*/


let tabs = ["Google", "YouTube", "ChatGPT"];

console.log("Original Tabs:", tabs); //Original Tabs: [ 'Google', 'YouTube', 'ChatGPT' ]

// 1. Close the last opened tab
tabs.pop();
console.log("After Closing Last Tab:", tabs); //After Closing Last Tab: [ 'Google', 'YouTube' ]

// 2. Add GitHub as the first tab
tabs.unshift("GitHub");
console.log("After Adding GitHub:", tabs); //After Adding GitHub: [ 'GitHub', 'Google', 'YouTube' ]

// 3. Display tabs in reverse order
tabs.reverse();
console.log("Tabs in Reverse Order:", tabs); //Tabs in Reverse Order: [ 'YouTube', 'Google', 'GitHub' ]


/* 
4. Food Delivery Orders Scenario: 
A food delivery application maintains current orders. 
Question: 
Declare an array with "Pizza", "Burger", "Pasta" and: 
1. Add "Sandwich" to the orders  
2. Remove the first order  
3. Display all orders as a comma-separated string
*/


let orders = ["Pizza", "Burger", "Pasta"];

console.log("Original Orders:", orders); //Original Orders: [ 'Pizza', 'Burger', 'Pasta' ]

// 1. Add Sandwich to the orders
orders.push("Sandwich");
console.log("After Adding Sandwich:", orders); //After Adding Sandwich: [ 'Pizza', 'Burger', 'Pasta', 'Sandwich' ]

// 2. Remove the first order
orders.shift();
console.log("After Removing First Order:", orders); //After Removing First Order: [ 'Burger', 'Pasta', 'Sandwich' ]

// 3. Display orders as comma-separated string
let orderString = orders.join(", ");
console.log("Final Orders:", orderString); //Final Orders: Burger, Pasta, Sandwich

/* 
5. Student Attendance System Scenario: 
A school application maintains student attendance. 
Question: 
Declare an array with "Ankit", "Riya", "Karan" and: 
1. Add "Neha" at the beginning  
2. Remove the last student from the list  
3. Create a separate copy of the attendance list
*/

let students =["Ankit", "Riya", "Karan"];
console.log("Initial Attendance:", students); //[ 'Ankit', 'Riya', 'Karan' ]

// 1. Add Neha at the beginning
students.unshift("Neha");
console.log("After Adding Neha at the beginning:", students); //After Adding Neha at the beginning: [ 'Neha', 'Ankit', 'Riya', 'Karan' ]

// 2. Remove the last student
students.pop();
console.log("After Removing Last Student:", students); //After Removing Last Student: [ 'Neha', 'Ankit', 'Riya' ]

// 3. Create a separate copy of the attendance list
let attendanceCopy = [...students]; //spread operator (...)
console.log("Copied Attendance list is:", attendanceCopy); //Copied Attendance list is: [ 'Neha', 'Ankit', 'Riya' ]

console.log("Original Attendance list is:", students); //Original Attendance list is: [ 'Neha', 'Ankit', 'Riya' ]

/* 
6. QA Test Case Management Scenario: 
A QA engineer stores executed test cases. 
Question: 
Declare an array with "LoginTest", "PaymentTest", "SearchTest" and: 
1. Create another copy of the same array  
2. Extract only the first 2 test cases  
3. Display test cases in reverse order 
*/

let testCases = ["LoginTest", "PaymentTest", "SearchTest"];

console.log("Original Test Cases:", testCases); //Original Test Cases: [ 'LoginTest', 'PaymentTest', 'SearchTest' ]

//1. Create another copy of the same array 
let copyTestCases = [...testCases];
console.log("Copied Test Cases:", copyTestCases); //Copied Test Cases: [ 'LoginTest', 'PaymentTest', 'SearchTest' ]

//2. Extract only the first 2 test cases
let firstTwoTests = copyTestCases.slice(0, 2); //slice(start, end) extracts elements from the starting index up to, but not including, the ending index.
console.log("First Two Test Cases:", firstTwoTests); //First Two Test Cases: [ 'LoginTest', 'PaymentTest' ]

//3. Display test cases in reverse order 
let reversedTestCases = copyTestCases.reverse(); 
console.log("Reversed Test Cases:", reversedTestCases); //Reversed Test Cases: [ 'SearchTest', 'PaymentTest', 'LoginTest' ]

/* 
7. Movie Recommendation App Scenario: 
A movie application stores recommended movies. 
Question: 
Declare an array with "Inception", "Avatar", "Titanic" and: 
1. Add "Interstellar" to the movie list  
2. Replace "Titanic" with "Jawan"  
3. Convert all movie names into a single string separated by "-"  
*/

let movies = ["Inception", "Avatar", "Titanic"];
console.log("Original Movie list is:",movies); //Original Movie list is: [ 'Inception', 'Avatar', 'Titanic' ]

//1. Add "Interstellar" to the movie list 
movies.push("Interstellar");
console.log("After adding 'Interstellar' to the mivie list",movies); //After adding 'Interstellar' to the mivie list [ 'Inception', 'Avatar', 'Titanic', 'Interstellar' ]

//2. Replace "Titanic" with "Jawan" 
movies.splice(2, 1, "Jawan"); // Here, splice(start, deleteCount, newElement) is used.
console.log("After Replacing 'Titanic' with 'Jawan' the moviw list is:", movies); //After Replacing 'Titanic' with 'Jawan' the moviw list is: [ 'Inception', 'Avatar', 'Jawan', 'Interstellar' ]

//3. Convert all movie names into a single string separated by "-" 
let movieString = movies.join("-");

console.log("Movie String separated by '-':", movieString); //Movie String separated by '-': Inception-Avatar-Jawan-Interstellar


/* 
8. Product Inventory Management Scenario: 
An admin manages product inventory. 
Question: 
Declare an array with "Mobile", "Laptop", "Tablet", "Camera" and: 
1. Remove "Tablet" from inventory  
2. Add "Smart Watch" after "Laptop"  
3. Create a duplicate copy of updated inventory
*/


let products = ["Mobile", "Laptop", "Tablet", "Camera"];

console.log("Original Inventory:", products); //Original Inventory: [ 'Mobile', 'Laptop', 'Tablet', 'Camera' ]

// 1. Remove Tablet from inventory
products.splice(2, 1); //Here, splice(start, deleteCount) is used.

console.log("After Removing Tablet:", products); // After Removing Tablet: [ 'Mobile', 'Laptop', 'Camera' ]

// 2. Add Smart Watch after Laptop
products.splice(2, 0, "Smart Watch");//Here, splice(start, deleteCount, newElement) is used.

console.log("After Adding Smart Watch:", products); //After Adding Smart Watch: [ 'Mobile', 'Laptop', 'Smart Watch', 'Camera' ]

// 3. Create a duplicate copy
let duplicateInventory = [...products];

console.log("Updated Inventory:", products); // Updated Inventory: [ 'Mobile', 'Laptop', 'Smart Watch', 'Camera' ]
console.log("Duplicate Inventory:", duplicateInventory); //Duplicate Inventory: [ 'Mobile', 'Laptop', 'Smart Watch', 'Camera' ]


/* 
9. Online Course Platform Scenario: 
An online learning platform stores enrolled courses. 
Question: 
Declare an array with "JavaScript", "Playwright", "Cypress" and: 
1. Remove the first course  
2. Add "TypeScript" at the beginning  
3. Extract only the last 2 courses
*/


let courses = ["JavaScript", "Playwright", "Cypress"];

console.log("Original Courses:", courses); //Original Courses: [ 'JavaScript', 'Playwright', 'Cypress' ]

// 1. Remove the first course
courses.shift();

console.log("After Removing First Course:", courses); //After Removing First Course: [ 'Playwright', 'Cypress' ]

// 2. Add TypeScript at the beginning
courses.unshift("TypeScript");

console.log("After Adding TypeScript at the beginning:", courses); //After Adding TypeScript at the beginning: [ 'TypeScript', 'Playwright', 'Cypress' ]

// 3. Extract only the last 2 courses
let lastTwoCourses = courses.slice(-2);

console.log("Last Two Courses:", lastTwoCourses); //Last Two Courses: [ 'Playwright', 'Cypress' ]


/* 
10. Music Playlist Application Scenario: 
A music app stores favorite songs. 
Question: 
Declare an array with "Song1", "Song2", "Song3" and: 
1. Display playlist in reverse order  
2. Remove the last song  
3. Add "NewSong" at the beginning  
4. Convert playlist into a single string
*/

let playlist = ["Song1", "Song2", "Song3"];

console.log("Original Playlist:", playlist); //Original Playlist: [ 'Song1', 'Song2', 'Song3' ]

// 1. Display playlist in reverse order
let reversedPlaylist = playlist.reverse();
console.log("Reversed Playlist:", reversedPlaylist); //Reversed Playlist: [ 'Song3', 'Song2', 'Song1' ]

// 2. Remove the last song
playlist.pop();

console.log("After Removing Last Song:", playlist); //After Removing Last Song: [ 'Song3', 'Song2' ]

// 3. Add NewSong at the beginning
playlist.unshift("NewSong");

console.log("After Adding NewSong:", playlist); //After Adding NewSong: [ 'NewSong', 'Song3', 'Song2' ]

// 4. Convert playlist into a single string
let playlistString = playlist.join(" - ");

console.log("Final Playlist String:", playlistString); //Final Playlist String: NewSong - Song3 - Song2

/* 
11. Bug Tracking System Scenario: 
A software team tracks bugs using arrays. 
Question: 
Declare an array with "Bug101", "Bug102", "Bug103" and: 
1. Add "Bug104"  
2. Remove "Bug102"  
3. Create a copy of the bug list
*/

let bugs = ["Bug101", "Bug102", "Bug103"];

console.log("Original Bug List:", bugs); //Original Bug List: [ 'Bug101', 'Bug102', 'Bug103' ]

// 1. Add Bug104
bugs.push("Bug104");

console.log("After Adding Bug104:", bugs); //After Adding Bug104: [ 'Bug101', 'Bug102', 'Bug103', 'Bug104' ]

// 2. Remove Bug102
bugs.splice(1, 1);

console.log("After Removing Bug102:", bugs); //After Removing Bug102: [ 'Bug101', 'Bug103', 'Bug104' ]

// 3. Create a separate copy
let bugCopy = [...bugs];

console.log("Copied Bug List:", bugCopy); //Copied Bug List: [ 'Bug101', 'Bug103', 'Bug104' ]

/* 
12. Daily Tasks Planner Scenario: 
A task planner application stores daily tasks. 
Question: 
Declare an array with "Wake Up", "Exercise", "Study" and: 
1. Add "Meeting" to the task list  
2. Remove the first task  
3. Reverse all tasks  
4. Display all tasks in a single string separated by " -> " 
*/


let tasks = ["Wake Up", "Exercise", "Study"];

console.log("Original Task List:", tasks); //Original Task List: [ 'Wake Up', 'Exercise', 'Study' ]

// 1. Add Meeting to the task list
tasks.push("Meeting");

console.log("After Adding Meeting:", tasks); //After Adding Meeting: [ 'Wake Up', 'Exercise', 'Study', 'Meeting' ]

// 2. Remove the first task
tasks.shift();

console.log("After Removing First Task:", tasks); //After Removing First Task: [ 'Exercise', 'Study', 'Meeting' ]

// 3. Reverse all tasks
tasks.reverse();

console.log("After Reversing Tasks:", tasks); //After Reversing Tasks: [ 'Meeting', 'Study', 'Exercise' ]

// 4. Convert tasks into a single string
let taskString = tasks.join(" -> ");

console.log("Final Task String:", taskString); //Final Task String: Meeting -> Study -> Exercise


/* 
13. Mobile Contacts List Scenario: 
A mobile app stores contact names. 
Question: 
Declare an array with "Ram", "Shyam", "Mohan" and: 
1. Add "Sita" at the beginning  
2. Remove the last contact  
3. Extract only the first 2 contacts
*/

let contacts = ["Ram", "Shyam", "Mohan"];

console.log("Original Contacts:", contacts); //Original Contacts: [ 'Ram', 'Shyam', 'Mohan' ]

// 1. Add Sita at the beginning
contacts.unshift("Sita");

console.log("After Adding Sita:", contacts); //After Adding Sita: [ 'Sita', 'Ram', 'Shyam', 'Mohan' ]

// 2. Remove the last contact
contacts.pop();

console.log("After Removing Last Contact:", contacts); //After Removing Last Contact: [ 'Sita', 'Ram', 'Shyam' ]

// 3. Extract only the first 2 contacts
let firstTwoContacts = contacts.slice(0, 2); //- slice() extracts selected elements. 0 = starting index. and 2 = ending index (not included).

console.log("First Two Contacts:", firstTwoContacts); //First Two Contacts: [ 'Sita', 'Ram' ]


/* 
14. Sports Team Selection Scenario: 
A coach manages selected players. 
Question: 
Declare an array with "Virat", "Rohit", "Gill" and: 
1. Add "Hardik" to the team  
2. Replace "Gill" with "KL Rahul"  
3. Display players in reverse order
*/


let players = ["Virat", "Rohit", "Gill"];

console.log("Original Team:", players); //Original Team: [ 'Virat', 'Rohit', 'Gill' ]

// 1. Add Hardik to the team
players.push("Hardik");

console.log("After Adding Hardik:", players); //After Adding Hardik: [ 'Virat', 'Rohit', 'Gill', 'Hardik' ]

// 2. Replace Gill with KL Rahul
players.splice(2, 1, "KL Rahul"); // Here, splice(start, deleteCount, newElement) is used.

console.log("After Replacing Gill:", players); //After Replacing Gill: [ 'Virat', 'Rohit', 'KL Rahul', 'Hardik' ]

// 3. Display players in reverse order
let reversedPlayers = [...players].reverse(); //[...players] creates a separate copy.

console.log("Players in Reverse Order:", reversedPlayers); //Players in Reverse Order: [ 'Hardik', 'KL Rahul', 'Rohit', 'Virat' ]


/* 
15. Real-Time Automation Framework Scenario: 
An automation framework stores failed test names. 
Question: 
Declare an array with "LoginFail", "CheckoutFail", "SearchFail" and: 
1. Add "ProfileFail"  
2. Remove the first failed test  
3. Create another copy of the failed tests array  
4. Extract only the first 2 failed tests  
5. Replace "CheckoutFail" with "PaymentFail"  
6. Convert all failures into a single comma-separated string
*/


let failedTests = ["LoginFail", "CheckoutFail", "SearchFail"];

console.log("Original Failed Tests:", failedTests); //Original Failed Tests: [ 'LoginFail', 'CheckoutFail', 'SearchFail' ]

// 1. Add ProfileFail
failedTests.push("ProfileFail");

console.log("After Adding ProfileFail:", failedTests); //After Adding ProfileFail: [ 'LoginFail', 'CheckoutFail', 'SearchFail', 'ProfileFail' ]

// 2. Remove the first failed test
failedTests.shift();

console.log("After Removing First Test:", failedTests); //After Removing First Test: [ 'CheckoutFail', 'SearchFail', 'ProfileFail' ]

// 3. Create another copy of the failed tests array
let failedTestsCopy = [...failedTests]; //Spread operator (...) creates a separate array.

console.log("Copied Failed Tests:", failedTestsCopy); //Copied Failed Tests: [ 'CheckoutFail', 'SearchFail', 'ProfileFail' ]

// 4. Extract only the first 2 failed tests
let first2Tests = failedTests.slice(0, 2);

console.log("First Two Failed Tests:", first2Tests); //First Two Failed Tests: [ 'CheckoutFail', 'SearchFail' ]

// 5. Replace CheckoutFail with PaymentFail
failedTests.splice(0, 1, "PaymentFail");

console.log("After Replacing CheckoutFail:", failedTests); //After Replacing CheckoutFail: [ 'PaymentFail', 'SearchFail', 'ProfileFail' ]

// 6. Convert failures into a comma-separated string
let failureString = failedTests.join(", ");

console.log("Final Failure String:", failureString); //Final Failure String: PaymentFail, SearchFail, ProfileFail

