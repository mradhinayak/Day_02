//1 problem
function maxOfThree(a, b, c){
    let max;
    if(a >= b && b >= c){
        max = {a}
    } else if (b >= a && b >= c){
        max = {b}
    } else {
        max = {c}
    }
    return max
}

console.log(maxOfThree(4, 7, 2))

// 2 Question
function checkPositiveOrNegative(num = 0){
    if(num > 0){
        return 'Positive'
    } else if(num < 0){
        return 'Negative'
    }
    return 'Zero'
}