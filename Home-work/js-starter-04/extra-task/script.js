let a = Number(prompt('Введіть перше число', '10'));
let b = Number(prompt('Введіть друге число', '5'));

let sum = a + b;
let difference = a - b;
let product = a * b;
let quotient = a / b;

alert(
  'Конкатенація\n' +
  a + ' + ' + b + ' = ' + sum + '\n' +
  a + ' - ' + b + ' = ' + difference + '\n' +
  a + ' * ' + b + ' = ' + product + '\n' +
  a + ' / ' + b + ' = ' + quotient
);

alert(`Шаблонні рядки
${a} + ${b} = ${sum}
${a} - ${b} = ${difference}
${a} * ${b} = ${product}
${a} / ${b} = ${quotient}`);
