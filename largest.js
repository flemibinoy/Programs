// Function to find the largest number in an array
function findLargestNumber(numbers) {
  if (numbers.length === 0) {
    return null; // Return null if array is empty
  }

  let largest = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }

  return largest;
}

// Sample array
const myNumbers = [10, 45, 3, 99, 7, 21];

// Call the function and store the result
const max = findLargestNumber(myNumbers);

// Print the result
console.log("The largest number is:", max);
