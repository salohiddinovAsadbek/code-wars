// Codewars solutions

/* 1. Your task is simple: combine input parts into a Unix style path.

The parameters are represented by strings which may contain letters, dots, spaces, slashes and backslashes.

Backslashes must be converted into slashes, spaces must be trimmed, empty parts must be removed and trailing slashes should be removed.

An empty path should be transformed into a slash.

A few example test cases have been added for a better understanding.

example: 

assert.strictEqual(combinePathsUri(), "/");
        assert.strictEqual(combinePathsUri("google", "search", "test"), "/google/search/test");
        assert.strictEqual(combinePathsUri(
            "   /testing", "", "", "  \\  empty", "\\parts/", " and ", "", "with/different\\slashes    "
            ), "/testing/empty/parts/and/with/different/slashes");
        assert.strictEqual(combinePathsUri(
            " .. ", "/complex/path/with/slashes/inside/", " . ", "\\complex\\path\\with\\back\\slashes\\inside\\"
            ), "/../complex/path/with/slashes/inside/./complex/path/with/back/slashes/inside");

*/

// solution
// function combinePathsUri(...fragments) {
//   let result = "";

//   let arr = fragments[0];

//   arr.map((item) => {
//     if (item.length !== 0) {
//       if (item.includes(`\\`)) {
//         item = item.replace(/\\/g, "/");
//       }
//       item = item.trim();
//       item = item.replace(/^\/+/, "");
//       item = item.replace(/\/+$/g, "");
//       result += `/${item}`;
//     }
//   });

//   return result;
// }

// console.log(
//   combinePathsUri([
//     " .. ",
//     "/complex/path/with/slashes/inside/",
//     " . ",
//     "\\complex\\path\\with\\back\\slashes\\inside\\",
//   ]),
// );

// NO 2

// In this lab you will create a function that returns the lowest index at which a value should be inserted into an array once it has been sorted in ascending order.

// Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

// User Stories:

// You should have a getIndexToIns function that takes two arguments: an array and a number.
// You should use the sort method to sort the array in ascending order.
// Your getIndexToIns function should return the lowest index at which the number should be inserted by using the findIndex method.
// Your getIndexToIns function should always return a number.
// Hint:
// The findIndex method is a built-in array method in JavaScript. It takes a callback function and returns the index of the first element that satisfies the condition. Both findIndex and sort are higher-order functions.

// Examples:

// getIndexToIns([1, 2, 3, 4], 1.5) should return 1 because 1.5 is greater than 1 (index 0) and less than 2 (index 1).
// getIndexToIns([20, 3, 5], 19) should return 2 because after sorting to [3, 5, 20], 19 is less than 20 (index 2) and greater than 5 (index 1).

// solution

// function getIndexToIns(arr, number) {
//   let num = number;
//   arr = arr.sort((a, b) => a - b);
//   let isBig;

//   if (num > arr[arr.length - 1]) {
//     num = arr[arr.length - 1];
//     isBig = true;
//   } else {
//     for (let i = 0; i < arr.length; i++) {
//       if (num <= arr[i]) {
//         num = arr[i];
//         break;
//       }
//     }
//   }

//   console.log(num);

//   let result = arr.findIndex((item) => item === num);

//   if (isBig) {
//     result++;
//   }

//   if (result === -1) {
//     return 0;
//   }

//   return result;
// }

// console.log(getIndexToIns([40, 60], 50));
