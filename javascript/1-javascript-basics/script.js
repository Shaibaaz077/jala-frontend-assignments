// Helper: shows text in an output box and also in the browser console
function show(outputId, text) {
  document.getElementById(outputId).textContent = text;
  console.log(text);
}

/* ================= TASK 1: Comments ================= */

// This is a single-line comment

/*
  This is a multi-line comment.
  It can span many lines.
  JavaScript ignores all comment text.
*/

document.getElementById("btnComments").addEventListener("click", function () {
  let message = "Hello from JavaScript"; // single-line comment at the end of a line
  /* multi-line comment used inside code */
  show("out1", message + "\n(Comments are ignored when the code runs.)");
});

/* ================= TASK 2: Sort fruits (descending) ================= */

const originalFruits = [
  "Banana",
  "Apple",
  "Mango",
  "Orange",
  "Grapes",
  "Cherry",
];
let fruits = [...originalFruits];

document.getElementById("fruitsOriginal").textContent =
  originalFruits.join(", ");

document.getElementById("btnSort").addEventListener("click", function () {
  // b compared to a gives descending (Z to A) order
  fruits.sort(function (a, b) {
    return b.localeCompare(a);
  });
  show("out2", "Descending order:\n" + fruits.join("\n"));
});

document
  .getElementById("btnResetFruits")
  .addEventListener("click", function () {
    fruits = [...originalFruits];
    show("out2", "Array reset to original order.");
  });

/* ================= TASK 3: for...in loop ================= */

document.getElementById("btnForIn").addEventListener("click", function () {
  const car = { brand: "Toyota", model: "Innova", year: 2022, color: "White" };
  let result = "for...in on an object:\n";

  for (let key in car) {
    result += key + " : " + car[key] + "\n";
  }

  const colors = ["Red", "Green", "Blue"];
  result += "\nfor...in on an array (gives index):\n";

  for (let index in colors) {
    result += index + " : " + colors[index] + "\n";
  }

  show("out3", result);
});

/* ================= TASK 4: Object "person" ================= */

const person = {
  firstname: "Shaibaaz",
  lastname: "Khan",
};

document.getElementById("btnPerson").addEventListener("click", function () {
  // Way 1: dot notation
  const way1 = person.firstname + " " + person.lastname;

  // Way 2: bracket notation
  const way2 = person["firstname"] + " " + person["lastname"];

  show(
    "out4",
    "Way 1 (dot notation): " +
      way1 +
      "\n" +
      "Way 2 (bracket notation): " +
      way2,
  );
});

/* ================= TASK 5: Variable hoisting ================= */

document.getElementById("btnHoist").addEventListener("click", function () {
  let result = "";

  // Initialization first, declaration after
  (function () {
    x = 10; // initialized first
    result += "x after assigning first = " + x + "\n";
    var x; // declared later (hoisted to the top)
  })();

  // Reading before the assignment gives undefined (declaration is hoisted, value is not)
  (function () {
    result += "y before assignment = " + y + "\n";
    var y = 20;
    result += "y after assignment = " + y + "\n";
  })();

  show("out5", result);
});

/* ================= TASK 6: Strict mode ================= */

document.getElementById("btnStrict").addEventListener("click", function () {
  let result = "";

  // Without strict mode: an undeclared variable silently becomes a global
  function normalMode() {
    undeclaredA = 100; // no error
    return undeclaredA;
  }
  result +=
    "Normal mode: undeclaredA = " + normalMode() + " (created as a global)\n\n";

  // With strict mode: an undeclared variable causes an error
  function strictMode() {
    "use strict";
    try {
      undeclaredB = 200; // ReferenceError in strict mode
    } catch (error) {
      return error.name + ": " + error.message;
    }
  }
  result += "Strict mode: " + strictMode();

  show("out6", result);
});
