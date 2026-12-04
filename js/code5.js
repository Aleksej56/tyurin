// Задание 5
let vklad = 70000;
let stavka = 23 / 100;
let okup = 10000000;

let years = 0;
while (vklad < okup) 
{
    vklad = Math.floor(vklad + vklad * stavka)
    years++    
}
console.log(years);