// Function to check if a number is even or odd
function checkEvenOrOdd(number) {
  if (typeof number !== 'number') {
    console.log("Please provide a valid number.");
    return;
  }

  if (number % 2 === 0) {
    console.log(number + " is even.");
  } else {
    console.log(number + " is odd.");
  }
}

// Example calls
checkEvenOrOdd(10); // Output: 10 is even.
checkEvenOrOdd(7);  // Output: 7 is odd.
checkEvenOrOdd("hello"); // Output: Please provide a valid number.
