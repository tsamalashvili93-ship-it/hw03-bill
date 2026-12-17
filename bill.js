// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

// Convert text into a number
const bill = Number(billText);

// Find the leftover amount
const leftover = bill % friends;

// Calculate each friend's share
const share = (bill - leftover) / friends;

// Check if the number of friends is even or odd
const isEven = friends % 2 === 0;
const isOdd = friends % 2 === 1;

// Check if wallet has enough money and bill is greater than 0
const canPay = wallet >= share && bill > 0;

// Convert invalid text into a number
const invalidNumber = Number("ten");

// Print results
console.log("Total bill:", bill);
console.log("Number of friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover amount:", leftover);
console.log("Is the number of friends even?", isEven);
console.log("Is the number of friends odd?", isOdd);
console.log("Can a friend pay?", canPay);
console.log('Number("ten"):', invalidNumber);

// Number("ten") returns NaN because "ten" is not a valid numeric string.