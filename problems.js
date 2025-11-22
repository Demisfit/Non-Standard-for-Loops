function oddIndices(arr) {
  let odiArr = [];
  for (i = 0; i < arr.length; i++) {
    // Return an array containing all the odd indices in the array
    if (i % 2 !== 0) {
      odiArr.push(arr[i]); // Your code here
    }
  }
  return odiArr;
}

function oddReverse(arr) {
  let odiRe = [];
  for (i = arr.length - 1; i >= 0; i--) {
    if (i % 2 !== 0) {
      odiRe.push(arr[i]); // Return an array containing all the odd indices starting from the end
    } // Your code here
  }
  return odiRe;
}

function secondPower(arr) {
  let seP = []; // Return an array containing all indices that are powers of 2
  for (i = 0; i < arr.length; i++) {
    if (i > 0 && (i & (i - 1)) === 0) {
      seP.push(arr[i]);
    }
  }
  return seP; // Your code here
}

function nthPower(arr, n) {
  let niP = []; // Return an array containing all indices that are powers of n
  for (i = 1; i < arr.length; i++) {
    let power = 1;
    let exp = 1;
    while (power < i) {
      power = Math.pow(n, exp);
      exp++; // Your code here
    }
    if (power === i) {
      niP.push(arr[i]);
    }
  }
  return niP;
}

function firstHalf(arr) {
  let fiHa = []; // Return an array containing the first half of an array
  for (i = 0; i < arr.length / 2; i++) {
    fiHa.push(arr[i]); // Include middle index on odd length arr
  }
  return fiHa; // Your code here
}

function secondHalf(arr) {
  let seHa = []; // Return an array containing the second half of an array
  for (i = arr.length / 2; i <= arr.length - 1; i++) {
    seHa.push(arr[i]); // Exclude middle index on odd length arr
  }
  return seHa; // Your code here
}

module.exports = {
  oddIndices,
  oddReverse,
  secondPower,
  nthPower,
  firstHalf,
  secondHalf,
};
