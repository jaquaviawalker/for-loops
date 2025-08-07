// Simple for loop print 1-10
console.log("Simple for loop print 1-10")
for (let i = 1; i <=10; i++){
    console.log(i)
}

// simple while loop print 1-10
console.log('simple while loop print 1-10')
let j =1;
while (j <= 10){
    console.log(j);
    j++;

}

// simple do while loop print 1-10
console.log('simple do while loop print 1-10')
let k = 1;

do {
    console.log(k);
    k++;
} while (k <= 10);

// . Sum from 1 to N
// •	Ask the user for a number N and calculate the sum from 1 to N.
// •	Try with both for and while.

console.log('Sum 1 to N for loop')
let number = prompt('Please enter a number: ')
let sum =1;
for (let a = 0; a <= number; a++){
    sum += a;
}
console.log(sum)

console.log('Sum 1 to N while loop')
let num2 = prompt('Please enter another number')
let sum2 = 1;
let b = 0

while (b <= num2){
    sum2 +=b;
    b++;
}
console.log(sum2)

