// Задание 2
let numb = 1216;
if (numb >= 0 & numb <= 10000)
{
    let lastTwo = numb % 100;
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