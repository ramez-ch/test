function reverseString(str) {
  return str.split("").reverse().join("");
}
function countCharacters(str) {
  return str.length;
}
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
function findMax(arr) {
  return Math.max(...arr);
}
function findMin(arr) {
  return Math.min(...arr);
}
function sumArray(arr) {
  return arr.reduce((acc, val) => acc + val, 0);
}
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}
function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;

  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  let fibSeq = [0, 1];
  while (fibSeq.length < n) {
    fibSeq.push(fibSeq[fibSeq.length - 1] + fibSeq[fibSeq.length - 2]);
  }
  return fibSeq;
}
console.log(reverseString("hello"));
console.log(countCharacters("hello world"));
console.log(capitalizeWords("hello world"));

console.log(findMax([1, 5, 2, 9]));
console.log(findMin([1, 5, 2, 9]));
console.log(sumArray([1, 5, 2, 9]));
console.log(filterArray([1, 5, 2, 9], (x) => x > 3));

console.log(factorial(5));
console.log(isPrime(17));
console.log(fibonacci(7));
