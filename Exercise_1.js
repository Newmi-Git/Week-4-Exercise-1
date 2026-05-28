function multiply(num1, num2, num3) {
    return num1 * num2 * num3
}

function convertToSeconds(minutes) {
    return minutes * 60
}

function fahrenheitToCelsius(temp) {
    return (temp - 32) * 5/9
}

function reverse(string) {
    let reversed = "";
    for (let i = string.length - 1; i >= 0; i--) {
        reversed += string[i];
    }
    return reversed;
}

function countVowels(string) {
    let vowels = "aeiou";
    let count = 0;
    for (let letter of string.toLowerCase()) {
        if (vowels.includes(letter)) {
            count++;
        }
    }
    return count;
}

function isPrime(number) {
    if (number < 2) {
        return `${number} is NOT Prime.`;
    }

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return `${number} is NOT Prime.`;
        }
    }

    return `${number} is Prime.`;
}


console.log(isPrime(2));   
console.log(isPrime(17));  
console.log(isPrime(4));   
console.log(isPrime(1));   