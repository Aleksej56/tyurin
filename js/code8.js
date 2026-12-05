const input2 = window.prompt("Введите трёхзначное число")

if (input2 === null)
{
    console.log("Вы не ввели число");
}
else 
{
    const number = Number(input2);
    const s = String(number);

    const a1 = s[0];
    const a2 = s[1];
    const a3 = s[2];

    if(number < 100 || number > 999)
    {
        console.log("Вы ввели не трёхзначное число");
    }
    else if(a1 == a2 || a1 == a3 || a2 == a3)
    {
        console.log("NO");
    }
    else
    {
        console.log("YES");
    }

}