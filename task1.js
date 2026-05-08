// 1 
// Formula (0°C × 9/5) + 32 = 32°F

function celsiusToFarenheit(c) {
    return (c * 9/5) + 32;
}


// 2

function reverseString(str) {
    let reversedStr = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversedStr += str[i];
    
    }
    return reversedStr;
}

3

function wordCount(str) {
    newStr = str.split(' ');
    return newStr.length;
}


// 4

function countVowels(str) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (isVowel(str[i])) {
            count++;
        }
    }
    return count;
}

function isVowel(char) {
    const vowels = 'aeiouAEIOU';
    return vowels.includes(char);
}

// 5

function factorial(a) {
    let b = 1;
    for (let i = a; i >= 1; i--) {
        b *= i;
    }
    return b
}


// 6

function evenSum(a) {
    let sum = 0;
    for (let i = 0; i < a; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }
    return sum;
}

// 7

function grade(a){
    if (a >= 90) {
        return 'A';
    } else if (a >= 80) {
        return 'B';
    } else if (a >= 70) {
        return 'C';
    } else if (a >= 60) {
        return 'D';
    } else {
        return 'F';
    }

}

// 8

function checkPassword(password){
    if (password.length < 8) {
        return false;
    }
    let hasUppercase = false;
    let hasNumber = false;
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= 'A' && password[i] <= 'Z') {
            hasUppercase = true;
        }
        if (password[i] >= '0' && password[i] <= '9') {
            hasNumber = true;
        }
    }
    return hasUppercase && hasNumber;

}

