// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables

const myname = "Emma";
const city = "Mississuaga";

let visits = 0;
visits += 1;
show("hello " + myname + " from " + city + ". Visits: " + visits);


// Task 2: Function and if (ticketLabel)

function ticketLabel(age) {
  if (age < 12) return "Child";
  if (age < 65) return "Adult";
  return "Senior";
}

show("Age 8: " + ticketLabel(8));
show("Age 30: " + ticketLabel(30));
show("Age 70: " + ticketLabel(70));


// Task 3: Array of places

const array = ["School", "Library", "Restuarant", "Bar", "Park"];
show("Array Size: " + array.length);

show("The last Array Item: " + array[4]);

show("Content: ")
for (let item of array) {
  show("Item: " + item);
}



// Task 4: Array of objects

const prods = [
  { title: 'apple', category: 'fruit', price: 10 },
  { title: 'banana', category: 'fruit', price: 20 },
  { title: 'cpu', category: 'elec', price: 100 },
  { title: 'gpu', category: 'elec', price: 3000 },
]

for (let prod of prods) {

  show(prod.title + ": $" + prod.price);
}


// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
  let total = 0;

  for (let item of items) {
    total += item.price;
  }
  return total;
}

show("Total: " + totalPrice(prods));
