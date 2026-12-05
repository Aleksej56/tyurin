let a = 114123;
let b = String(a);

if (b.length !== 6) {
  console.log("Введён некорректный номер билета");
} else {
  const sum1 = +b[0] + +b[1] + +b[2]; 
  const sum2 = +b[3] + +b[4] + +b[5];

  console.log(sum1 === sum2 ? "YES" : "NO");
}