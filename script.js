function greet(name) {
  return "Hello, " + name + "!";
}

// Display message in browser
if (typeof document !== "undefined") {
  document.getElementById("message").textContent =
    greet("UCP students");
}

// Export function for Node.js tests
if (typeof module !== "undefined") {
  module.exports = { greet };
}