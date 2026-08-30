
//-------------CALCULATOR TIP---------//

const calculateTip = (billAmount, numberOfPeople, serviceQuality) => {

  // Check if the number of people is valid
  if (numberOfPeople <= 0) {
    return {
      error: "Number of people must be at least 1"
    };
  }

  
  // Check if the bill amount is valid
  if (billAmount < 0) {
    return {
      error: "Bill amount cannot be negative"
    };
  }

  // Convert service quality to lowercase
  let quality = serviceQuality.toLowerCase();

  // Set the default tip percentage
  let tipPercentage = 0.15;

  // Check the service quality
  if (quality === "poor") {
    tipPercentage = 0.10;
  } else if (quality === "good") {
    tipPercentage = 0.15;
  } else if (quality === "excellent") {
    tipPercentage = 0.20;
  } else {
    // Invalid service quality defaults to good
    quality = "good";
    tipPercentage = 0.15;
  }

  // Calculate the total tip
  const tipAmount = billAmount * tipPercentage;

  // Calculate the final bill including the tip
  const totalBill = billAmount + tipAmount;

  // Calculate each person's share of the tip
  const tipPerPerson = tipAmount / numberOfPeople;

  // Calculate each person's total payment
  const totalPerPerson = totalBill / numberOfPeople;

  // Return the results as an object
  return {
    tipPerPerson: tipPerPerson,
    totalPerPerson: totalPerPerson,
    totalBill: totalBill
  };
};


// Test 1
console.log(calculateTip(5000, 4, "excellent"));


// Test 2
console.log(calculateTip(1200, 0, "good"));





// ---------------GRADE CALCULATOR-------------//

// Create an arrow function called calculateGrade
// It takes one parameter called scores
const calculateGrade = (scores) => {

  // Start totalWeight at 0
  // This will be used to check if all weights add up to 1.0
  let totalWeight = 0;

  // Start weightedAverage at 0
  // This will store the final weighted grade
  let weightedAverage = 0;


  // Loop through each object inside the scores array
  for (let item of scores) {

    // Add each item's weight to totalWeight
    // Example: 0.4 + 0.3 + 0.3 = 1.0
    totalWeight += item.weight;

    // Multiply each score by its weight
    // Then add the result to weightedAverage
    // Example: 85 * 0.4 = 34
    weightedAverage += item.score * item.weight;
  }


  // Check if the weights add up to approximately 1.0
  // Math.abs() gives us the positive difference
  // If the difference is more than 0.01, return an error
  if (Math.abs(totalWeight - 1) > 0.01) {
    return {
      error: "Weights must add up to 1.0"
    };
  }


  // Create a variable to store the letter grade
  let letterGrade;


  // Check if the weighted average is 70 or above
  // If true, the grade is A
  if (weightedAverage >= 70) {
    letterGrade = "A";

  // If the score is between 60 and 69, the grade is B
  } else if (weightedAverage >= 60) {
    letterGrade = "B";

  // If the score is between 50 and 59, the grade is C
  } else if (weightedAverage >= 50) {
    letterGrade = "C";

  // If the score is between 40 and 49, the grade is D
  } else if (weightedAverage >= 40) {
    letterGrade = "D";

  // Any score below 40 gets an F
  } else {
    letterGrade = "F";
  }


  // Create a variable to store Pass or Fail
  let status;


  // A score of 40 or above is a Pass
  if (weightedAverage >= 40) {
    status = "Pass";

  // Any score below 40 is a Fail
  } else {
    status = "Fail";
  }


  // Return the final results as an object
  return {
    weightedAverage: weightedAverage,
    letterGrade: letterGrade,
    status: status
  };
};



// Test the function using the assignment example
console.log(
  calculateGrade([
    // Exam score is 85 and contributes 40%
    { name: "Exam", score: 85, weight: 0.4 },

    // Assignment score is 90 and contributes 30%
    { name: "Assignment", score: 90, weight: 0.3 },

    // Project score is 78 and contributes 30%
    { name: "Project", score: 78, weight: 0.3 }
  ])
);



//-------------PASSWORD STRENGTH CHECKER---------------------//

// Create an arrow function called checkPasswordStrength
// It takes one parameter called password
const checkPasswordStrength = (password) => {

  // Start the score at 0
  // Every password requirement that is met will add 1 point
  let score = 0;

  // Create an empty array called missing
  // We will add any missing password requirements into this array
  const missing = [];


  // Check if the password has at least 8 characters
  if (password.length >= 8) {

    // Add 1 point if the password is at least 8 characters long
    score++;

  } else {

    // If not, add the requirement to the missing array
    missing.push("At least 8 characters");
  }


  // Check if the password contains an uppercase letter
  // [A-Z] means any capital letter from A to Z
  if (/[A-Z]/.test(password)) {

    // Add 1 point if an uppercase letter is found
    score++;

  } else {

    // Add the missing requirement to the array
    missing.push("Uppercase letter");
  }


  // Check if the password contains a lowercase letter
  // [a-z] means any lowercase letter from a to z
  if (/[a-z]/.test(password)) {

    // Add 1 point if a lowercase letter is found
    score++;

  } else {

    // Add the missing requirement to the array
    missing.push("Lowercase letter");
  }


  // Check if the password contains a number
  // [0-9] means any number from 0 to 9
  if (/[0-9]/.test(password)) {

    // Add 1 point if a number is found
    score++;

  } else {

    // Add the missing requirement to the array
    missing.push("Number");
  }


  // Check if the password contains a special character
  // These are the special characters required by the assignment
  if (/[!@#$%^&*()_+\-=]/.test(password)) {

    // Add 1 point if a special character is found
    score++;

  } else {

    // Add the missing requirement to the array
    missing.push("Special character");
  }


  // Create a variable to store the password strength
  let strength;


  // A score between 0 and 2 means the password is Weak
  if (score <= 2) {
    strength = "Weak";

  // A score of exactly 3 means the password is Medium
  } else if (score === 3) {
    strength = "Medium";

  // A score of 4 or 5 means the password is Strong
  } else {
    strength = "Strong";
  }


  // Return the final result as an object
  return {
    strength: strength,
    score: score,
    missing: missing
  };
};


// Test 1 - Weak password
console.log(checkPasswordStrength("hello"));


// Test 2 - Strong password
console.log(checkPasswordStrength("MyP@ssw0rd!"));