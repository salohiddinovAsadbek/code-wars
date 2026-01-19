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

// NO 3

// Compare two arrays and return a new array with any items only found in one of the two given arrays, but not both. In other words, return the symmetric difference of the two arrays.

// Example:

// Array A: ["diamond", "stick", "apple"]

// Array B: ["stick", "emerald", "bread"]

// Result: ["diamond", "apple", "emerald", "bread"]

// Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

// User Stories:

// Your function diffArray should return an array.
// Your function should take two arguments, both of which are arrays.
// Your function should make use of the filter method.
// Your function should return the symmetric difference of the two arrays.
// Your function should return an empty array if there is no symmetric difference.

// solution
// function diffArray(arr1, arr2) {
//   let result1 = arr1.filter((item) => {
//     console.log(arr2.indexOf(item));
//     if (arr2.indexOf(item) == -1) {
//       return item;
//     }
//   });

//   let result2 = arr2.filter((item) => {
//     if (arr1.indexOf(item) == -1) {
//       return item;
//     }
//   });

//   return [...result1, ...result2];

//   //   return filter;
// }

// console.log(
//   diffArray(["car", "bike", "bus"], ["bike", "train", "plane", "bus"]),
// );

// NO 4

// In this lab, you will create a function that takes an initial array as its first argument, followed by one or more additional arguments representing the values to remove.

// Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

// User Stories:

// You should have a destroyer function that accepts an array and one or more additional arguments.
// The destroyer function should return a new array excluding all elements from the first argument that match any of the subsequent arguments.
// The function must accept an indeterminate number of arguments.

// solution

// function destroyer(arr, ...args) {
//   console.log(args);

//   let result = arr.filter((item) => {
//     if (!args.includes(item)) {
//       return item;
//     }
//   });

//   return result;
// }

// console.log(
//   destroyer(
//     [
//       "possum",
//       "trollo",
//       12,
//       "safari",
//       "hotdog",
//       92,
//       65,
//       "grandma",
//       "bugati",
//       "trojan",
//       "yacht",
//     ],
//     "yacht",
//     "possum",
//     "trollo",
//     "safari",
//     "hotdog",
//     "grandma",
//     "bugati",
//     "trojan",
//   ),
// );
