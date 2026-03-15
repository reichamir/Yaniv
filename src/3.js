document.getElementById(
  "app"
).innerHTML = `<input id="input" placeholder="Enter text"></input>`;

const inputElement = document.getElementById("input");

inputElement.oninput = debounce(() => {
  const value = inputElement.value;

  console.log("request to server:", value);
}, 1000);
