//         Program
// -------------------------
// Input        |   Output
// n (integer)  |  n factorial

// 1. Start
// 2. Input n
// 3. Set result = 1
// 4. For i from 1 to n:
//    - Multiply result by i
// 5. Return result
// 6. End

function factorialize(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result = result * i;
    }

    return result;
}

console.log(factorialize(5)); // 120

