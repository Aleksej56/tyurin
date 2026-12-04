// Задание 4
let numbers = [64, 101, 80, 219, 84, 572, 72, 92];
let sum = 0;
for (const n of numbers)
{
    if(n >= 10 && n < 100 && n % 8 === 0)
    {
        sum += n;
    }
}
console.log(sum);