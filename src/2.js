let origNum = 8;
let origObj = { color: "blue" };

const changeItUp = (num, obj) => {
  num = 7;
  obj.color = "red";
};

changeItUp(origNum, origObj);

console.log(origNum);
console.log(origObj.color);
