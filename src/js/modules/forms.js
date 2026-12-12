// Відправка всіх форм через AJAX без перезавантаження сторінки (п. 3, 4, 6 ТЗ)
import checkNumInputs from './checkNumInputs';
import { closeAllModals } from './modals';
import { resetModalState } from './changeModalState';

// Адреса сервера. У ТЗ є assets/server.php, але для нього потрібен PHP-сервер.
// Для демонстрації використовуємо тестовий сервер jsonplaceholder, який приймає
// будь-які дані й повертає їх назад. Для реального сайту достатньо змінити URL.
const SERVER_URL = 'https://jsonplaceholder.typicode.com/posts';

const message = {
    loading: 'Завантаження...',
    success: 'Дякуємо! Незабаром ми з вами зв’яжемося',
    failure: 'Щось пішло не так...'
};

// Відправка даних. async/await — сучасний запис роботи з промісами
const postData = async (url, data) => {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify(data)
    });

    if (!res.ok) {
        throw new Error(`Could not fetch ${url}, status: ${res.status}`);
    }

    return res.json();
};

const forms = (state) => {
    const allForms = document.querySelectorAll('form');

    checkNumInputs('input[name="user_phone"]');

    allForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // без цього сторінка перезавантажиться

            // Блок зі статусом відправки під формою
            const statusMessage = document.createElement('div');
            statusMessage.classList.add('status');
            statusMessage.style.cssText = 'margin-top: 1rem; font-size: 1.6rem; text-align: center;';
            statusMessage.textContent = message.loading;
            form.appendChild(statusMessage);

            // FormData збирає всі поля форми, переводимо в звичайний об'єкт
            const data = {};
            new FormData(form).forEach((value, key) => {
                data[key] = value;
            });

            // Форма з останнього кроку калькулятора — додаємо всі дані калькулятора
            const isCalcForm = Boolean(form.closest('.popup_calc_end'));
            if (isCalcForm) {
                Object.assign(data, state);
            }

            postData(SERVER_URL, data)
                .then(res => {
                    console.log(res); // дані, які отримав сервер
                    statusMessage.textContent = message.success;
                })
                .catch(() => {
                    statusMessage.textContent = message.failure;
                })
                .finally(() => {
                    form.reset();
                    if (isCalcForm) {
                        resetModalState(state);
                    }
                    // Через 4 секунди прибираємо повідомлення і закриваємо модальне вікно
                    setTimeout(() => {
                        statusMessage.remove();
                        if (form.closest('[class^="popup"]')) {
                            closeAllModals();
                        }
                    }, 4000);
                });
        });
    });
};

export default forms;
