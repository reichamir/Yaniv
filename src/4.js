function promiseAll(promises) {}

const promiseArr = [
  new Promise((resolve) => setTimeout(resolve, 400, "apple")),
  new Promise((resolve) => setTimeout(resolve, 2000, "banana")),
  new Promise((resolve) => setTimeout(resolve, 100, "orange")),
  "mango",
];

promiseAll(promiseArr)
  .then((fruits) => console.log(fruits.toString()))
  .catch((err) => console.log("Error:", err));
