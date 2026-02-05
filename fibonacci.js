#!/usr/bin/node
function fibs(n) {
  if (n < 1) {
    return [];
  }
  if (n === 1) {
    return [0];
  }
  const arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr.at(-1) + arr.at(-2));
  }
  return arr;
}

console.log(fibs(10));

function fibsRec(n, arr = [0, 1]) {
  if (n < 1) {
    return [];
  }
  if (n === 1) {
    return [0];
  }
  if (n === 2) {
    return arr;
  }
  arr.push(arr.at(-1) + arr.at(-2));
  return fibsRec(n - 1, arr);
}

console.log(fibsRec(10));
