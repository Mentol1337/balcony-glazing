// Модальні вікна (п. 1, 2, 6, 10 ТЗ)

// Ширина смуги прокрутки: коли модалка відкрита, ми ховаємо скрол сторінки,
// і щоб контент «не стрибав», додаємо body відступ такої ж ширини
const calcScrollWidth = () => {
    const div = document.createElement('div');
    div.style.width = '50px';
    div.style.height = '50px';
    div.style.overflowY = 'scroll';
    div.style.visibility = 'hidden';
    document.body.appendChild(div);
    const scrollWidth = div.offsetWidth - div.clientWidth;
    div.remove();
    return scrollWidth;
};

// Усі модальні вікна сторінки — щоб при відкритті одного закривати інші
const modalSelectors = ['.popup', '.popup_engineer', '.popup_calc', '.popup_calc_profile', '.popup_calc_end'];

export const closeAllModals = () => {
    modalSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(modal => {
            modal.style.display = 'none';
        });
    });
    document.body.style.overflow = '';
    document.body.style.marginRight = '0px';
};

export const openModal = (modal) => {
    closeAllModals();
    modal.style.display = 'block';
    modal.classList.add('animated', 'fadeIn'); // анімація з animate.css
    document.body.style.overflow = 'hidden';
    document.body.style.marginRight = `${calcScrollWidth()}px`;
};

const isAnyModalOpen = () => {
    return modalSelectors.some(selector => {
        const modal = document.querySelector(selector);
        return modal && getComputedStyle(modal).display !== 'none';
    });
};

// Одна універсальна функція замість окремого коду для кожної кнопки (п. 12 ТЗ)
//  triggerSelector — що відкриває вікно
//  modalSelector   — яке вікно
//  closeSelector   — хрестик
//  canOpen         — додаткова перевірка перед відкриттям (для кроків калькулятора)
const bindModal = ({ triggerSelector, modalSelector, closeSelector, canOpen = () => true }) => {
    const triggers = document.querySelectorAll(triggerSelector);
    const modal = document.querySelector(modalSelector);
    const close = modal.querySelector(closeSelector);

    triggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            if (e.target) {
                e.preventDefault(); // посилання з href="#" не повинні гортати сторінку вгору
            }
            if (!canOpen()) {
                return;
            }
            openModal(modal);
        });
    });

    // Закриття по хрестику
    close.addEventListener('click', () => {
        closeAllModals();
    });

    // Закриття по кліку на підкладку (саме на неї, а не на вміст вікна)
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeAllModals();
        }
    });
};

// Закриття будь-якого вікна клавішею Esc — зручно для користувача
const bindEscape = () => {
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Escape') {
            closeAllModals();
        }
    });
};

// Через 60 секунд на сторінці показуємо .popup (п. 10 ТЗ),
// але лише якщо користувач зараз не працює з іншим вікном
const showModalByTime = (selector, time) => {
    setTimeout(() => {
        if (!isAnyModalOpen()) {
            openModal(document.querySelector(selector));
        }
    }, time);
};

// Підсвічує незаповнене поле червоною рамкою
const markInvalid = (input, isInvalid) => {
    input.style.border = isInvalid ? '1px solid red' : '';
};

const modals = (state) => {
    bindModal({
        triggerSelector: '.popup_engineer_btn',
        modalSelector: '.popup_engineer',
        closeSelector: '.popup_close'
    });

    bindModal({
        triggerSelector: '.phone_link',
        modalSelector: '.popup',
        closeSelector: '.popup_close'
    });

    // Калькулятор, крок 1
    bindModal({
        triggerSelector: '.popup_calc_btn',
        modalSelector: '.popup_calc',
        closeSelector: '.popup_calc_close'
    });

    // Крок 2 — лише якщо введені ширина і висота
    bindModal({
        triggerSelector: '.popup_calc_button',
        modalSelector: '.popup_calc_profile',
        closeSelector: '.popup_calc_profile_close',
        canOpen: () => {
            const width = document.querySelector('#width');
            const height = document.querySelector('#height');
            markInvalid(width, !state.width);
            markInvalid(height, !state.height);
            return Boolean(state.width && state.height);
        }
    });

    // Крок 3 — лише якщо обраний профіль (холодне або тепле)
    bindModal({
        triggerSelector: '.popup_calc_profile_button',
        modalSelector: '.popup_calc_end',
        closeSelector: '.popup_calc_end_close',
        canOpen: () => {
            const labels = document.querySelectorAll('.popup_calc_profile .checkbox-custom');
            labels.forEach(label => markInvalid(label, !state.profile));
            return Boolean(state.profile);
        }
    });

    bindEscape();
    showModalByTime('.popup', 60000);
};

export default modals;
