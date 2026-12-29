const { sum, multiply, divide, isEven } = require('../math');

describe('sum', () => {
  test('sum: возвращает корректную сумму двух чисел', () => {
    // toBe проверяет точное равенство результата ожидаемой сумме
    expect(sum(2, 3)).toBe(5);
  });

  test('sum: корректно работает с отрицательными числами', () => {
    // toBe проверяет сумму отрицательных чисел
    expect(sum(-2, -3)).toBe(-5);
  });
});

describe('multiply', () => {
  test('multiply: возвращает корректное произведение', () => {
    // toBe проверяет точное значение произведения
    expect(multiply(4, 5)).toBe(20);
  });

  test('multiply: возвращает 0 при умножении на 0', () => {
    // toBe проверяет равенство результата нулю
    expect(multiply(7, 0)).toBe(0);
  });
});

describe('divide', () => {
  test('divide: возвращает корректный результат деления', () => {
    // toBe проверяет точное значение частного
    expect(divide(10, 2)).toBe(5);
  });

  test('divide: выбрасывает ошибку при делении на 0', () => {
    // toThrow проверяет, что функция выбрасывает ожидаемую ошибку
    expect(() => divide(10, 0)).toThrow('Деление на ноль');
  });
});

describe('isEven', () => {
  test('isEven: возвращает true для чётных чисел', () => {
    // toBe проверяет точное логическое значение true
    expect(isEven(8)).toBe(true);
  });

  test('isEven: возвращает false для нечётных чисел', () => {
    // toBe проверяет точное логическое значение false
    expect(isEven(7)).toBe(false);
  });
});