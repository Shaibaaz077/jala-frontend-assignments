// Show text in an output box and also in the console
function show(outputId, text) {
  const box = document.getElementById(outputId);
  if (box) {
    box.textContent = text;
  } else {
    console.error("Missing element id: " + outputId);
  }
  console.log(text);
}

// Attach an event to an element by id (warns instead of crashing if the id is missing)
function on(id, eventName, handler) {
  const element = document.getElementById(id);
  if (!element) {
    console.error("Missing element id: " + id);
    return;
  }
  element.addEventListener(eventName, handler);
}

/* ================= TASK 1: Current date and time ================= */

on("btnDateTime", "click", function () {
  const now = new Date();
  show("out1", now.toLocaleDateString() + "  " + now.toLocaleTimeString());
});

/* ================= TASK 2: Form validation ================= */

on("validationForm", "submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const input = document.getElementById("username");
  const message = document.getElementById("out2");

  if (input.value.trim() === "") {
    message.textContent = "Name cannot be empty. Please enter a value.";
    message.className = "message error";
    input.classList.add("invalid");
  } else {
    message.textContent =
      "Form submitted successfully. Hello, " + input.value.trim() + "!";
    message.className = "message success";
    input.classList.remove("invalid");
  }
});

/* ================= TASK 3: console.log for debugging ================= */

on("btnDebug", "click", function () {
  const value1 = document.getElementById("num1").value;
  const value2 = document.getElementById("num2").value;

  console.log("Raw input 1:", value1, "| type:", typeof value1);
  console.log("Raw input 2:", value2, "| type:", typeof value2);

  // Bug if we skip conversion: "5" + "3" gives "53"
  console.log("Without conversion:", value1 + value2);

  const a = Number(value1);
  const b = Number(value2);
  const sum = a + b;

  console.log("Converted values:", a, b);
  console.log("Sum:", sum);
  console.warn("This is a warning message");
  console.error("This is an error message");
  console.table({ first: a, second: b, sum: sum });

  show("out3", "Sum = " + sum + "  (see the console for debug logs)");
});

/* ================= TASK 4: Cookies ================= */

function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie =
    name +
    "=" +
    encodeURIComponent(value) +
    "; expires=" +
    date.toUTCString() +
    "; path=/";
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (let i = 0; i < cookies.length; i++) {
    const parts = cookies[i].split("=");
    if (parts[0] === name) {
      return decodeURIComponent(parts[1]);
    }
  }
  return "";
}

function checkCookie(name) {
  return getCookie(name) !== "";
}

function deleteCookie(name) {
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
}

on("btnSetCookie", "click", function () {
  const name = document.getElementById("cookieName").value.trim();
  const value = document.getElementById("cookieValue").value.trim();

  if (name === "" || value === "") {
    show("out4", "Please enter both a cookie name and a value.");
    return;
  }
  setCookie(name, value, 7);
  show("out4", "Cookie set: " + name + " = " + value + " (expires in 7 days)");
});

on("btnGetCookie", "click", function () {
  const name = document.getElementById("cookieName").value.trim();
  const value = getCookie(name);
  if (value !== "") {
    show("out4", "Cookie value of '" + name + "': " + value);
  } else {
    show("out4", "No cookie found with the name '" + name + "'");
  }
});

on("btnCheckCookie", "click", function () {
  const name = document.getElementById("cookieName").value.trim();
  if (checkCookie(name)) {
    show("out4", "Yes, the cookie '" + name + "' exists.");
  } else {
    show("out4", "No, the cookie '" + name + "' does not exist.");
  }
});

on("btnDeleteCookie", "click", function () {
  const name = document.getElementById("cookieName").value.trim();
  deleteCookie(name);
  show("out4", "Cookie '" + name + "' deleted.");
});

/* ================= TASK 5: JSON object and dot notation ================= */

const student = {
  name: "Aman Khan",
  age: 22,
  isEnrolled: true,
  address: {
    city: "Hyderabad",
    state: "Telangana",
  },
  skills: ["HTML", "CSS", "JavaScript"],
};

on("btnJson", "click", function () {
  const result =
    "name: " +
    student.name +
    "\n" +
    "age: " +
    student.age +
    "\n" +
    "isEnrolled: " +
    student.isEnrolled +
    "\n" +
    "city (nested): " +
    student.address.city +
    "\n" +
    "state (nested): " +
    student.address.state +
    "\n" +
    "first skill: " +
    student.skills[0] +
    "\n\n" +
    "JSON string:\n" +
    JSON.stringify(student, null, 2);

  show("out5", result);
});
