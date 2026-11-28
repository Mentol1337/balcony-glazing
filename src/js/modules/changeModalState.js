// Калькулятор (п. 6 ТЗ): збираємо все, що обрав користувач, в об'єкт state
import checkNumInputs from './checkNumInputs';

const changeModalState = (state) => {
    const icons = document.querySelectorAll('.balcon_icons_img');
    const bigImages = document.querySelectorAll('.big_img > img');
    const width = document.querySelector('#width');
    const height = document.querySelector('#height');
    const type = document.querySelector('#view_type');
    const profiles = document.querySelectorAll('.popup_calc_profile .checkbox');

    checkNumInputs('#width');
    checkNumInputs('#height');

    // Форма балкона: маленьке превью збільшується, під ним — відповідна велика картинка
    const selectForm = (index) => {
        icons.forEach((icon, i) => icon.classList.toggle('do_image_more', i === index));
        bigImages.forEach((img, i) => {
            img.style.display = i === index ? 'inline-block' : 'none';
        });
        state.form = index + 1;
    };

    icons.forEach((icon, i) => {
        icon.addEventListener('click', () => selectForm(i));
    });

    width.addEventListener('input', () => {
        state.width = width.value;
    });

    height.addEventListener('input', () => {
        state.height = height.value;
    });

    // Тип скління — значення обраного пункту списку
    type.addEventListener('change', () => {
        state.type = type.value;
    });

    // Профіль: можна обрати лише один чекбокс — холодне або тепле
    profiles.forEach((checkbox, i) => {
        checkbox.addEventListener('change', () => {
            profiles.forEach((box, j) => {
                box.checked = j === i ? checkbox.checked : false;
            });
            state.profile = checkbox.checked ? (i === 0 ? 'Холодное' : 'Теплое') : undefined;
        });
    });

    // Початкові значення, щоб у дані потрапило те, що видно на екрані
    selectForm(0);
    state.type = type.value;
};

// Очищення калькулятора після відправки форми
export const resetModalState = (state) => {
    Object.keys(state).forEach(key => delete state[key]);
    document.querySelector('#width').value = '';
    document.querySelector('#height').value = '';
    const type = document.querySelector('#view_type');
    type.selectedIndex = 0;
    state.type = type.value;
    state.form = 1;
    document.querySelectorAll('.popup_calc_profile .checkbox').forEach(box => {
        box.checked = false;
    });
    const icons = document.querySelectorAll('.balcon_icons_img');
    const bigImages = document.querySelectorAll('.big_img > img');
    icons.forEach((icon, i) => icon.classList.toggle('do_image_more', i === 0));
    bigImages.forEach((img, i) => {
        img.style.display = i === 0 ? 'inline-block' : 'none';
    });
};

export default changeModalState;
