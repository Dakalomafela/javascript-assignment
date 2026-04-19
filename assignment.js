// Q1: Grade evaluation using switch and ternary

let score = 85; // Change this value to test different scores

// Determine grade using switch (true) pattern for range matching
let grade;
switch (true) {
    case score >= 90 && score <= 100:
        grade = 'A';
        break;
    case score >= 80 && score < 90:
        grade = 'B';
        break;
    case score >= 70 && score < 80:
        grade = 'C';
        break;
    case score >= 60 && score < 70:
        grade = 'D';
        break;
    case score < 60 && score >= 0:
        grade = 'F';
        break;
    default:
        grade = 'Invalid score';
}

console.log(`Score: ${score}, Grade: ${grade}`);

// Ternary operator to check pass/fail (pass if >= 60)
let passStatus = score >= 60 ? 'Passed' : 'Failed';
console.log(`Result: ${passStatus}`);

// Q2: Type conversion and truthy/falsy checks

// Part 1: Convert string "25" to number
let strNumber = "25";
let convertedNumber = Number(strNumber);  // or parseInt(strNumber)
console.log(`Converted "${strNumber}" to number:`, convertedNumber);

// Part 2: Test truthy and falsy values
const testValues = [0, "", "hello", null, undefined, NaN];

console.log("\nTruthy / Falsy checks:");
testValues.forEach(value => {
    if (value) {
        console.log(`${value} is truthy`);
    } else {
        console.log(`${value} is falsy`);
    }
});

// Q3: greetingBot function with logical operators and template literals

function greetingBot(name, isMorning) {
    // Using logical AND to return morning greeting when isMorning is true
    return isMorning ? `Good morning, ${name}!` : `Hello, ${name}!`;
}

// Test the function with different inputs
console.log(greetingBot("Alice", true));   // Good morning, Alice!
console.log(greetingBot("Bob", false));    // Hello, Bob!
console.log(greetingBot("Charlie", 1));    // Good morning, Charlie! (truthy)

// Q4: Social media post object with method and destructuring

const post = {
    username: "js_coder",
    caption: "Loving the sunny weather! ☀️",
    likes: 42,
    comments: ["Great shot!", "Where is this?"],

    // Method to increment likes
    addLike() {
        this.likes += 1;
        console.log(`Like added! Total likes: ${this.likes}`);
    }
};

// Test the addLike method
post.addLike();  // Increments likes to 43

// Object destructuring to extract username and caption
const { username, caption } = post;
console.log("\nPost details:");
console.log(`Username: ${username}`);
console.log(`Caption: ${caption}`);

// Q5: Spread operator, for loop pattern, while loop countdown

// Part 1: Merge two arrays using spread operator
const array1 = [1, 2, 3, 4];
const array2 = [5, 6, 7, 8];
const mergedArray = [...array1, ...array2];
console.log("Merged array:", mergedArray);

// Part 2: Print the star pattern using nested for loops
console.log("\nPattern:");
const rows = 5;
for (let i = 1; i <= rows; i++) {
    let line = "";
    // Leading spaces for alignment
    for (let j = 1; j <= rows - i; j++) {
        line += "   ";  // three spaces to match " *  " width
    }
    // Stars with spaces between them
    for (let k = 1; k <= i; k++) {
        line += "*    "; // star followed by 4 spaces
    }
    console.log(line);
}

// Part 3: While loop to print numbers from 10 down to 1
console.log("\nCountdown from 10 to 1:");
let counter = 10;
while (counter >= 1) {
    console.log(counter);
    counter--;
}
