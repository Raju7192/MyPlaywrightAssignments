function isOddOrEven() {
    let num = 10;
    if (num % 2 === 0) {
        console.log(num, "It is Even Number");
    } else if (num % 2  == 1) {
        console.log(num, "It is Odd Number");
    } else {
        console.log(num, "It is not odd or even number");
    }
}

isOddOrEven();