// У поля з телефоном і розмірами можна вводити лише цифри (п. 3, 4, 6 ТЗ)
const checkNumInputs = (selector) => {
    document.querySelectorAll(selector).forEach(input => {
        input.addEventListener('input', () => {
            input.value = input.value.replace(/\D/g, ''); // \D — будь-який символ, що не цифра
        });
    });
};

export default checkNumInputs;
