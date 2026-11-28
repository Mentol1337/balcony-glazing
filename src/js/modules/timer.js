// Таймер зворотного відліку до кінця акції (п. 8 ТЗ)

// Додає нуль попереду: 5 -> "05"
const addZero = (num) => (num >= 0 && num < 10 ? `0${num}` : `${num}`);

// Скільки часу лишилося до дедлайну
const getTimeRemaining = (endtime) => {
    const total = Date.parse(endtime) - Date.parse(new Date());

    if (total <= 0) {
        return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
        total,
        days: Math.floor(total / (1000 * 60 * 60 * 24)),
        hours: Math.floor((total / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((total / 1000 / 60) % 60),
        seconds: Math.floor((total / 1000) % 60)
    };
};

const timer = (selector, deadline) => {
    const timerBlock = document.querySelector(selector);
    if (!timerBlock) {
        return;
    }

    const days = timerBlock.querySelector('#days');
    const hours = timerBlock.querySelector('#hours');
    const minutes = timerBlock.querySelector('#minutes');
    const seconds = timerBlock.querySelector('#seconds');

    const updateClock = () => {
        const t = getTimeRemaining(deadline);

        days.textContent = addZero(t.days);
        hours.textContent = addZero(t.hours);
        minutes.textContent = addZero(t.minutes);
        seconds.textContent = addZero(t.seconds);

        if (t.total <= 0) {
            clearInterval(timeInterval); // час вийшов — зупиняємо таймер
        }
    };

    const timeInterval = setInterval(updateClock, 1000);
    updateClock(); // одразу показуємо правильний час, без затримки в 1 секунду
};

export default timer;
