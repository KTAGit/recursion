#!/usr/bin/node

function merg(left, right) {
  const result = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
    if (left.length === i) {
      for (let c = j; c < right.length; c++) {
        result.push(right[c]);
      }
      return result;
    }
    if (right.length === j) {
      for (let s = i; s < left.length; s++) {
        result.push(left[s]);
      }
      return result;
    }
  }
}

function mergeSort(arr) {
  let left;
  let right;
  if (!arr || arr.length <= 1) {
    return arr;
  }

  if (arr.length > 1) {
    const half = arr.length / 2;

    left = arr.slice(0, half);
    right = arr.slice(half, arr.length);
    left = mergeSort(left);
    right = mergeSort(right);

    return merg(left, right);
  }
}

console.log(mergeSort([]));
console.log(mergeSort([73]));
console.log(mergeSort([1, 2, 3, 4, 5]));
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));
