// Helper: shows text in an output box and also in the browser console
function show(outputId, text) {
  document.getElementById(outputId).textContent = text;
  console.log(text);
}

/* ================= TASK 1: this keyword ================= */

// Inline version is written in the HTML: onclick="this.style.display = 'none'"

// Event listener version: "this" is the button that was clicked
document.getElementById("btnVanish2").addEventListener("click", function () {
  this.style.display = "none";
});

// Show both buttons again
document.getElementById("btnShowAgain").addEventListener("click", function () {
  const buttons = document.querySelectorAll(".vanish-btn");
  buttons.forEach(function (btn) {
    btn.style.display = "inline-block";
  });
});

/* ================= TASK 2: call() and apply() ================= */

const person1 = { firstname: "Aman", lastname: "Khan" };
const person2 = { firstname: "Sara", lastname: "Ali" };

// A normal function that uses "this"
function introduce(city, country) {
  return (
    this.firstname + " " + this.lastname + " lives in " + city + ", " + country
  );
}

document.getElementById("btnCallApply").addEventListener("click", function () {
  // call(): first argument is "this", the rest are passed ONE BY ONE
  const result1 = introduce.call(person1, "Hyderabad", "India");

  // apply(): first argument is "this", the rest are passed as an ARRAY
  const result2 = introduce.apply(person2, ["Mumbai", "India"]);

  show(
    "out2",
    "call():  " +
      result1 +
      "\n" +
      "apply(): " +
      result2 +
      "\n\n" +
      "Difference:\n" +
      "call(thisArg, arg1, arg2)    -> arguments separated by commas\n" +
      "apply(thisArg, [arg1, arg2]) -> arguments passed as an array",
  );
});

/* ================= TASK 3: Counter ================= */

let count = 0;
const countValue = document.getElementById("countValue");

document.getElementById("btnCount").addEventListener("click", function () {
  count++; // increment on every click
  countValue.textContent = count;
});

document.getElementById("btnCountReset").addEventListener("click", function () {
  count = 0;
  countValue.textContent = count;
});

/* ================= TASK 4: Counter with getter and setter ================= */

const counter = {
  _count: 0, // underscore means "private by convention"

  // getter: runs when you READ counter.value
  get value() {
    return this._count;
  },

  // setter: runs when you ASSIGN counter.value = something
  set value(newValue) {
    if (newValue < 0) {
      throw new Error("Counter cannot be negative");
    }
    this._count = newValue;
  },
};

const accessorValue = document.getElementById("accessorValue");

function updateAccessorView() {
  accessorValue.textContent = counter.value; // uses the getter
}

document.getElementById("btnAccInc").addEventListener("click", function () {
  counter.value = counter.value + 1; // getter reads, setter writes
  updateAccessorView();
  show("out4", "Setter used. New value = " + counter.value);
});

document.getElementById("btnAccSet").addEventListener("click", function () {
  counter.value = 10; // setter
  updateAccessorView();
  show("out4", "Setter used. Value set to " + counter.value);
});

document.getElementById("btnAccNeg").addEventListener("click", function () {
  try {
    counter.value = -5; // setter rejects this
  } catch (error) {
    show("out4", "Error from setter: " + error.message);
  }
});

document.getElementById("btnAccReset").addEventListener("click", function () {
  counter.value = 0;
  updateAccessorView();
  show("out4", "Counter reset to 0");
});

/* ================= TASK 5: Prototype ================= */

// An existing constructor function
function Person(firstname, lastname) {
  this.firstname = firstname;
  this.lastname = lastname;
}

// Create an object BEFORE adding new properties
const existingPerson = new Person("Shaibaaz", "Khan");

// Add more properties and methods through the prototype
Person.prototype.nationality = "Indian";

Person.prototype.fullName = function () {
  return this.firstname + " " + this.lastname;
};

Person.prototype.greet = function () {
  return "Hello, I am " + this.fullName() + " (" + this.nationality + ")";
};

document.getElementById("btnProto").addEventListener("click", function () {
  const newPerson = new Person("Sara", "Ali");

  show(
    "out5",
    "Existing object (created before adding):\n" +
      "  nationality: " +
      existingPerson.nationality +
      "\n" +
      "  " +
      existingPerson.greet() +
      "\n\n" +
      "New object (created after adding):\n" +
      "  nationality: " +
      newPerson.nationality +
      "\n" +
      "  " +
      newPerson.greet() +
      "\n\n" +
      "Both objects share the same prototype, so both get the new properties.",
  );
});
