# 1. Find the Maximum of Three Numbers

```js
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
```

---

# 2. Check if a Number is Positive, Negative, or Zero

```js
function checkPositiveOrNegative(num = 0){
    if(num > 0){
        return 'Positive'
    } else if(num < 0){
        return 'Negative'
    }
    return 'Zero'
}
```

---

# 3. Calculate Electricity Bill

```js

```

---

# 4. Check if a Character is a Vowel or Consonant

```js

```

---

# 5. Check if a Year is a Leap Year

```js

```
