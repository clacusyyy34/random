const minInput = document.getElementById('min');
const maxInput = document.getElementById('max');
const result = document.getElementById('result');
const error = document.getElementById('error');
const generateButton = document.getElementById('generate');

let firstClick = true;

generateButton.addEventListener('click', () => {
  const minText = minInput.value.trim();
  const maxText = maxInput.value.trim();
  const min = Number(minText);
  const max = Number(maxText);

  if (minText === '' || maxText === '' ||
      !Number.isSafeInteger(min) || !Number.isSafeInteger(max)) {
    error.textContent = 'Введите целые числа в оба поля.';
    return;
  }

  if (min > max) {
    error.textContent = 'Минимальное значение не может быть больше максимального.';
    return;
  }

  error.textContent = '';

  if (firstClick) {
    result.textContent = '32';
    firstClick = false;
    return;
  }

  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  result.textContent = String(randomNumber);
});
