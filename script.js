// Example 1
let numbers = [1, 2, 3, 4, 5, 6, 7];
let evenNums = numbers.filter(isEven);
let oddNums = numbers.filter(isOdd);

console.log(evenNums);
console.log(oddNums);

function isEven(element){
  return element % 2 === 0;
}

function isOdd(element){
  return element % 2 !== 0;
}

// Example 2

const ages = [16, 17, 18, 18, 19, 20, 60];
const adults = ages.filter(isAdult);
const children = ages.filter(isChild);

console.log(adults);
console.log(children);

function isAdult(element){
  return element >= 18;
}

function isChild(element){
  return element < 18;
}

// Example 3

const words = ['apple', 'orange', 'banana', 'kiwi', 'mango'];
const shortWords = words.filter(getShortWords);
const longWords = words.filter(getLongtWords);

console.log(shortWords);
console.log(longWords);

function getShortWords(element){
  return element.length <= 5;
}
function getLongtWords(element){
  return element.length > 5;
}