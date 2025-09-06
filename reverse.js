// Function to reverse a given string
function reverseString(str) {
  if (typeof str !== 'string') {
    console.log("Please provide a valid string.");
    return;
  }

  // Split the string into characters, reverse them, and join back into a string
  const reversed = str.split('').reverse().join('');
  console.log("Reversed string:", reversed);
}

// Example usage
reverseString("hello");   // Output: Reversed string: olleh
reverseString("JavaScript"); // Output: Reversed string: tpircSavaJ
reverseString(123); // Output: Please provide a valid string.
