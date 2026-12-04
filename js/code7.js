const input = window.prompt("Введите число");

if (input === null) {
  console.log("Вы отменили ввод");
} else {
  const number = Number(input);

  if (number > 0) {
    console.log("Число положительное");
  } else if (number === 0) {
    console.log("Ноль");
  } else {
    // Сюда попадут и отрицательные числа, и NaN (если ввели буквы)
    if (Number.isNaN(number)) {
      console.log("Это не число");
    } else {
      console.log("Число отрицательное");
    }
  }
}
