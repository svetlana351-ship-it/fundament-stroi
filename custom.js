// Подсказка калькулятора: выбор постройки ставит типичное число свай.
// Дальше человек двигает слайдер сам, цифра в сообщении считается по нему.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-s-calc]');
  if (!form) return;
  const range = form.querySelector('input[name="piles"]');
  const preset = { 'Дом': 16, 'Баня': 8, 'Забор': 6, 'Пристройка': 10 };
  form.querySelectorAll('input[name="object"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked || !range) return;
      const value = preset[radio.dataset.label];
      if (!value) return;
      range.value = String(value);
      range.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
});
