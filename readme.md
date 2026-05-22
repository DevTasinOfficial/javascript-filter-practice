# 📘 JavaScript `filter()` Method Practice

## 📌 Description
In this lesson, I explored how the **`filter()` method** works in JavaScript.  
I practiced with three different examples to understand how filtering can be applied to arrays.

---

## 🧑‍💻 Examples

### 1️⃣ Even & Odd Numbers
```js
let numbers = [1, 2, 3, 4, 5, 6, 7];
let evenNums = numbers.filter(isEven);
let oddNums = numbers.filter(isOdd);

console.log(evenNums); // [2, 4, 6]
console.log(oddNums);  // [1, 3, 5, 7]

function isEven(element){
  return element % 2 === 0;
}

function isOdd(element){
  return element % 2 !== 0;
}
