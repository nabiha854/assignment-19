function power(a, b) {
  let result = 1;

  for (let i = 0; i < Math.abs(b); i++) {
    result *= a;
  }

  if (b < 0) {
    result = 1 / result;
  }

  return result;
}

// Example usage:
console.log(power(2, 3));   // Output: 8
console.log(power(5, -2));  // Output: 0.04
console.log(power(3, 0));   // Out


function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    return true; // It's a leap year
  } else {
    return false; // Not a leap year
  }
}

// Example usage:
let year = 2024;
if (isLeapYear(year)) {
  console.log(year + " is a leap year.");
} else {
  console.log(year + " is not a leap year.");
}


// Function to calculate average
function calculateAverage(mark1, mark2, mark3) {
    return (mark1 + mark2 + mark3) / 3;
}

// Function to calculate percentage
function calculatePercentage(mark1, mark2, mark3, totalMarksPerSubject = 100) {
    let totalMarks = mark1 + mark2 + mark3;
    return (totalMarks / (3 * totalMarksPerSubject)) * 100;
}

// Main function
function mainFunction() {
    let mark1 = parseFloat(prompt("Enter marks for subject 1:"));
    let mark2 = parseFloat(prompt("Enter marks for subject 2:"));
    let mark3 = parseFloat(prompt("Enter marks for subject 3:"));

    let avg = calculateAverage(mark1, mark2, mark3);
    let perc = calculatePercentage(mark1, mark2, mark3);

    alert(`Average Marks: ${avg.toFixed(2)}\nPercentage: ${perc.toFixed(2)}%`);
}

// Call main function
mainFunction();


// Custom function to find index of a character in a string
function customIndexOf(str, char) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i; // Return index as soon as character is found
        }
    }
    return -1; // Return -1 if character is not found
}

// Example usage
let myString = "Hello World";
let character = "o";

let index = customIndexOf(myString, character);
console.log(`The index of '${character}' is: ${index}`);


function removeVowels(sentence) {
    // Check if the sentence is more than 25 characters
    if (sentence.length > 25) {
        return "Error: Sentence exceeds 25 characters.";
    }

    // Regular expression to match vowels (both uppercase and lowercase)
    return sentence.replace(/[aeiouAEIOU]/g, '');
}

// Example usage
let sentence = "Hello, how are you?";
console.log(removeVowels(sentence)); // Output: "Hll, hw r y?"


function countDoubleVowels(sentence) {
    let count = 0;
    const vowels = "aeiouAEIOU";

    for (let i = 0; i < sentence.length - 1; i++) {
        let firstChar = sentence[i];
        let secondChar = sentence[i + 1];

        switch (true) {
            case vowels.includes(firstChar) && vowels.includes(secondChar):
                count++;
                break;
            default:
                // do nothing
                break;
        }
    }

    return count;
}

// Example usage
let sntence = "I see a beautiful rainbow in the sky";
console.log(countDoubleVowels(sntence)); // Output: 4
function countDoubleVowels(sentence) {
    let count = 0;
    const vowels = "aeiouAEIOU";

    for (let i = 0; i < sentence.length - 1; i++) {
        let firstChar = sentence[i];
        let secondChar = sentence[i + 1];

        switch (true) {
            case vowels.includes(firstChar) && vowels.includes(secondChar):
                count++;
                break;
            default:
                break;
        }
    }

    return count;
}

// Example usage
let sentene = "Pleases read this application and give me gratuity";
console.log(countDoubleVowels(sentence)); // Output: 3

// Function to convert km to meters
function toMeters(km) {
    return km * 1000;
}

// Function to convert km to feet
function toFeet(km) {
    return km * 3280.84; // 1 km = 3280.84 feet
}

// Function to convert km to inches
function toInches(km) {
    return km * 39370.1; // 1 km = 39370.1 inches
}

// Function to convert km to centimeters
function toCentimeters(km) {
    return km * 100000; // 1 km = 100000 cm
}

// Example usage
let distanceKm = parseFloat(prompt("Enter distance between two cities in kilometers:"));

console.log(`Distance in meters: ${toMeters(distanceKm)} m`);
console.log(`Distance in feet: ${toFeet(distanceKm)} ft`);
console.log(`Distance in inches: ${toInches(distanceKm)} in`);
console.log(`Distance in centimeters: ${toCentimeters(distanceKm)} cm`);


// Function to calculate overtime pay
function calculateOvertime(hoursWorked) {
    const regularHours = 40;
    const overtimeRate = 12; // Rs. per hour
    let overtimeHours = 0;
    let overtimePay = 0;

    if (hoursWorked > regularHours) {
        overtimeHours = hoursWorked - regularHours;
        overtimePay = overtimeHours * overtimeRate;
    }

    return overtimePay;
}

// Example usage
let hoursWorked = parseInt(prompt("Enter total hours worked:"));
let pay = calculateOvertime(hoursWorked);

console.log(`Overtime pay: Rs. ${pay}`);


function calculateNotes(amount) {
    let hundreds = 0, fifties = 0, tens = 0;

    // Check if amount is valid (multiple of 10)
    if (amount % 10 !== 0) {
        return "Amount should be a multiple of 10.";
    }

    // Give as many 100 notes as possible
    hundreds = Math.floor(amount / 100);
    amount = amount % 100;

    // Give as many 50 notes as possible
    fifties = Math.floor(amount / 50);
    amount = amount % 50;

    // Give as many 10 notes as possible
    tens = Math.floor(amount / 10);
    amount = amount % 10;

    return `100s: ${hundreds}, 50s: ${fifties}, 10s: ${tens}`;
}

// Example usage
let withdrawAmount = parseInt(prompt("Enter amount to withdraw (in multiples of 10):"));
console.log(calculateNotes(withdrawAmount));
