// Question 1 
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Question 2 
let q2 = 2;
while (q2 <= 10) {
  console.log(q2);
  q2 += 2;
}

//  Question 3 
let sum3 = 0;
for (let i = 1; i <= 10; i++) {
  sum3 += i;
}
console.log("Sum 1-10:", sum3);

// Question 4 
let n4 = 5, fact4 = 1;
while (n4 > 1) {
  fact4 *= n4;
  n4--;
}
console.log("Factorial of 5:", fact4);

//  Question 5
for (let i = 1; i <= 5; i++) {
  console.log("Square:", i * i);
}

//  Question 6 
let n6 = 1;
while (n6 <= 5) {
  console.log("Cube:", n6 ** 3);
  n6++;
}

// Question 7 
const names = ["Alice", "Bob", "Charlie", "David"];
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}

//  Question 8 
const arr8 = [10, 20, 30, 40, 50];
let sum8 = 0, i8 = 0;
while (i8 < arr8.length) {
  sum8 += arr8[i8];
  i8++;
}
console.log("Array Sum:", sum8);

//  Question 9 
const fruits = ["apple", "banana", "orange", "kiwi"];
for (let i = fruits.length - 1; i >= 0; i--) {
  console.log(fruits[i]);
}

//  Question 10
const arr10 = [25, 10, 45, 30, 15];
let largest = arr10[0], i10 = 1;
while (i10 < arr10.length) {
  if (arr10[i10] > largest) largest = arr10[i10];
  i10++;
}
console.log("Largest:", largest);

//Question 11
let sum11 = 0;   

for (let i = 2; i <= 20; i += 2) {
  sum11 += i;
}
console.log("Even sum 1–20:", sum11);


// Question 12
let product12 = 1, i12 = 1;
while (i12 <= 15) {
  if (i12 % 2 !== 0) product12 *= i12;
  i12++;
}
console.log("Odd product 1-15:", product12);

//  Question 13 
for (let i = 1; i <= 5; i++) {
  console.log("*".repeat(i));
}

//  Question 14
let q14 = 10;
while (q14 >= 1) {
  console.log(q14);
  q14--;
}

//  Question 15 
let fact15 = 1;
for (let i = 1; i <= 6; i++) {
  fact15 *= i;
}
console.log("Factorial of 6:", fact15);

// Question 16 
let n16 = 123, sum16 = 0;
while (n16 > 0) {
  sum16 += n16 % 10;
  n16 = Math.floor(n16 / 10);
}
console.log("Sum of digits:", sum16);

// Question 17
for (let i = 5; i >= 1; i--) {
  console.log(String(i).repeat(i));
}

// Question 18 
let a = 0, b = 1, count = 0;
while (count < 10) {
  console.log(a);
  [a, b] = [b, a + b];
  count++;
}

//Question 19 
for (let num = 2; num <= 20; num++) {
  let prime = true;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      prime = false;
      break;
    }
  }
  if (prime) console.log("Prime:", num);
}

// Question 20 
let n20 = 12345, rev = 0;
while (n20 > 0) {
  rev = rev * 10 + (n20 % 10);
  n20 = Math.floor(n20 / 10);
}
console.log("Reversed:", rev);
