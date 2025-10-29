const prompt = require('prompt-sync')({ sigint: true }); // Exit on Ctrl+C

let arr = [2, 3, 5, 3, 2, 5, 2];

// Brute Force Algorithm. 
let maxOddNumberObject = {
    number: 0,
    max: 1,
}

function findMaxOddNumber() {
    let max, number;
    for (let i = 0; i < arr.length; i++) {
        max = 1;
        number = arr[i];
        for (let j = i + 1; j < arr.length; j++) {
            if (number === arr[j]) {
                max++;
            }
        }
        if (max % 2 == 1 && max > maxOddNumberObject.max) {
            maxOddNumberObject.number = number;
            maxOddNumberObject.max = max;
        }
    }

    return maxOddNumberObject;
}

//console.log(findMaxOddNumber());



// Optimal Algorithm
let maxOddNumberObjectOP = new Object();

function findMaxOddNumberOP() {
    let result = {
        key: 1
    };
    for (let i = 0; i < arr.length; i++) {

        if (maxOddNumberObjectOP.hasOwnProperty(arr[i])) {
            maxOddNumberObjectOP[arr[i]] = maxOddNumberObjectOP[arr[i]] += 1;
        } else {
            maxOddNumberObjectOP[arr[i]] = 1;
        }

    }


    for (const currentKey in maxOddNumberObjectOP) {
        if (maxOddNumberObjectOP[currentKey] % 2 == 1 && maxOddNumberObjectOP[currentKey] > result.key) {
            result.key = currentKey;
        }
    }
    return result;
}

console.log(findMaxOddNumberOP());
