// Задание 2
let numb2 = 1216;
if (numb2 >= 0 & numb2 <= 10000)
{
    let lastTwo = numb2 % 100;
    if (lastTwo < 10)
    {
        console.log("0" + lastTwo)
    }
    else 
    {
        console.log(lastTwo);
    }
}
else 
{
    console.log("число отрицательное или превышает значение в 10.000")
}